import { useMemo } from 'react';
import {
  useDepositAvailability,
  useVaultCapacity,
} from '@/modules/defi-wrapper';
import {
  useDappStatus,
  useEthereumBalance,
  useWethBalance,
} from '@/modules/web3';
import { useAwaiter } from '@/shared/hooks';
import type {
  DepositFormValidationAsyncContextType,
  DepositFormValidationContextType,
} from './types';

export const useDepositFormData = () => {
  const { isWalletConnected } = useDappStatus();
  const ethBalanceQuery = useEthereumBalance();
  const wethBalanceQuery = useWethBalance();
  const vaultCapacityQuery = useVaultCapacity();
  const depositAvailabilityQuery = useDepositAvailability();

  const isLoading =
    ethBalanceQuery.isLoading ||
    wethBalanceQuery.isLoading ||
    vaultCapacityQuery.isLoading ||
    depositAvailabilityQuery.isLoading;

  const contextValue: DepositFormValidationAsyncContextType | undefined =
    useMemo(() => {
      if (
        ethBalanceQuery.data == undefined ||
        wethBalanceQuery.data == undefined ||
        vaultCapacityQuery.data == undefined ||
        depositAvailabilityQuery.data == undefined
      )
        return undefined;
      return {
        tokens: {
          ETH: {
            balance: ethBalanceQuery.data,
            maxDeposit: vaultCapacityQuery.data.remainingDepositCapacityEth,
          },
          WETH: {
            balance: wethBalanceQuery.data ?? 0n,
            maxDeposit: vaultCapacityQuery.data.remainingDepositCapacityEth,
          },
        },
        pool: depositAvailabilityQuery.data,
      };
    }, [
      ethBalanceQuery.data,
      wethBalanceQuery.data,
      vaultCapacityQuery.data,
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
    vaultCapacityQuery,
    context,
    contextValue,
    isLoading,
  };
};
