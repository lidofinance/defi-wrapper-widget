import { useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import invariant from 'tiny-invariant';
import { useVault, readWithReport } from '@/modules/vaults';
import { useLidoSDK } from '@/modules/web3';
import { useDefiWrapper } from '../wrapper-provider';
import {
  assertDepositAvailable,
  type DepositAvailability,
  LOW_TVL_DEPOSIT_THRESHOLD,
} from './deposit-availability';

export * from './deposit-availability';

/**
 * Pool/vault state that gates deposits, shared by all pool types
 * (StvPool, StvStETHPool, StvStrategyPool all deposit ETH via the same pool `depositETH`).
 *
 * Read post-report so it matches the state the deposit tx will see.
 */
export const useDepositAvailability = () => {
  const { publicClient } = useLidoSDK();
  const { wrapper } = useDefiWrapper();
  const { activeVault, queryKeys } = useVault();

  return useQuery({
    queryKey: [...queryKeys.state, 'deposit-availability'],
    enabled: !!wrapper && !!activeVault,
    queryFn: async (): Promise<DepositAvailability> => {
      invariant(wrapper, '[useDepositAvailability] wrapper is required');
      invariant(activeVault, '[useDepositAvailability] vault is required');

      const [quarantine, totalAssets, totalSupply] = await readWithReport({
        publicClient,
        report: activeVault.report,
        contracts: [
          activeVault.lazyOracle.prepare.vaultQuarantine([activeVault.address]),
          wrapper.prepare.totalAssets(),
          wrapper.prepare.totalSupply(),
        ] as const,
      });

      return {
        isQuarantined: quarantine.isActive,
        totalAssets,
        totalSupply,
        isLowTvl: totalAssets < LOW_TVL_DEPOSIT_THRESHOLD,
      };
    },
  });
};

/**
 * Pre-flight guard for deposit tx preparation (call inside `transactions()`).
 * The form may have been open since the last poll, so refetch availability
 * right before signing: the query cache update also refreshes deposit alerts/blocking,
 * and the tx is aborted with a displayable error instead of being sent.
 * Guard only — does not change the amounts the user confirmed.
 */
export const useCheckDepositAvailability = () => {
  const { refetch } = useDepositAvailability();

  return useCallback(
    async (amount: bigint) => {
      const { data } = await refetch({ throwOnError: true });
      invariant(data, '[useCheckDepositAvailability] availability is missing');
      assertDepositAvailable(data, amount);
    },
    [refetch],
  );
};
