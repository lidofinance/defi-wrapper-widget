import { parseEther } from 'viem';
import { useQuery } from '@tanstack/react-query';
import invariant from 'tiny-invariant';
import { useVault, readWithReport } from '@/modules/vaults';
import { useLidoSDK } from '@/modules/web3';
import { useDefiWrapper } from '../wrapper-provider';

// below this pool TVL a single deposit/rounding can noticeably move the stv rate
export const LOW_TVL_DEPOSIT_THRESHOLD = parseEther('0.1');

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
    queryFn: async () => {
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
