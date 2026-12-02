import { zodResolver } from '@hookform/resolvers/zod';
import invariant from 'tiny-invariant';
import { z } from 'zod';

import { ASYNC_FORM_CONTEXT_TIMEOUT } from '@/consts/form';
import {
  depositTokenSchema,
  nonZeroDepositPreviewSchema,
  mintTokenSchema,
  tokenAmountSchema,
} from '@/shared/hook-form/validation';
import { awaitWithTimeout } from '@/utils/await-with-timeout';

import type {
  DepositFormValidatedValues,
  DepositFormValidationAsyncContextType,
  DepositFormValidationContextType,
  DepositFormValues,
} from './types';
import type { Resolver } from 'react-hook-form';

type DepositFormValidationSchemaParams =
  DepositFormValidationAsyncContextType & {
    depositToken: z.infer<typeof depositTokenSchema>;
  };

export const depositFormValidationSchema = ({
  depositToken,
  tokens,
  pool,
}: DepositFormValidationSchemaParams) => {
  const { balance, maxDeposit } = tokens[depositToken];

  return z.object({
    token: depositTokenSchema,
    amount: nonZeroDepositPreviewSchema(
      tokenAmountSchema(
        balance,
        maxDeposit ?? undefined,
        'Exceeds maximum deposit limit',
      ),
      pool,
    ),
    referral: z.string().nullable(),
    tokenToMint: mintTokenSchema,
  });
};

export const DepositFormResolver: Resolver<
  DepositFormValues,
  DepositFormValidationContextType,
  DepositFormValidatedValues
> = async (values, context, options) => {
  invariant(context, '[DepositFormResolver] context is undefined');
  const contextValue = await awaitWithTimeout(
    context.asyncContext,
    ASYNC_FORM_CONTEXT_TIMEOUT,
  );

  const schema = depositFormValidationSchema({
    ...contextValue,
    depositToken: values.token,
  });

  return zodResolver<DepositFormValues, unknown, DepositFormValidatedValues>(
    schema,
  )(values, context, options);
};
