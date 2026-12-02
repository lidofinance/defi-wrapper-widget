import { useMemo } from 'react';
import { useDepositAvailability } from '@/modules/defi-wrapper';
import {
  useDappStatus,
  useEthereumBalance,
  useWethBalance,
} from '@/modules/web3';
import { useAwaiter } from '@/shared/hooks';
import {
  DepositFormValidationAsyncContextType,
  DepositFormValidationContextType,
} from './types';

export const useDepositFormData = () => {
  const { isWalletConnected } = useDappStatus();
  const ethBalanceQuery = useEthereumBalance();
  const wethBalanceQuery = useWethBalance();
  const depositAvailabilityQuery = useDepositAvailability();

  const isLoading =
    ethBalanceQuery.isLoading ||
    wethBalanceQuery.isLoading ||
    depositAvailabilityQuery.isLoading;

  const contextValue: DepositFormValidationAsyncContextType | undefined =
    useMemo(() => {
      if (
        (ethBalanceQuery.data == undefined &&
          wethBalanceQuery.data == undefined) ||
        depositAvailabilityQuery.data == undefined
      )
        return undefined;
      return {
        tokens: {
          ETH: { balance: ethBalanceQuery.data ?? 0n, maxDeposit: null },
          WETH: { balance: wethBalanceQuery.data ?? 0n, maxDeposit: null },
        },
        pool: depositAvailabilityQuery.data,
      };
    }, [
      ethBalanceQuery.data,
      wethBalanceQuery.data,
      depositAvailabilityQuery.data,
    ]);

  const asyncContext = useAwaiter(contextValue).awaiter;

  const context: DepositFormValidationContextType = useMemo(() => {
    return {
      asyncContext,
      isWalletConnected,
    };
  }, [isWalletConnected, asyncContext]);

  return {
    ethBalanceQuery,
    wethBalanceQuery,
    depositAvailabilityQuery,
    context,
    contextValue,
    isLoading,
  };
};
