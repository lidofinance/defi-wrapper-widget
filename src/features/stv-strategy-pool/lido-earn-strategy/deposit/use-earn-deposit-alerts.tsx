import type { DepositAlertEntry } from '@/shared/components/deposit-alerts';
import { FormatToken } from '@/shared/formatters';
import { useEarnPosition } from '../hooks';

/**
 * Earn-strategy specific deposit alerts, merged by `useDepositAlerts`.
 * `amount` is optional so the form provider (outside form context) can use it for blocking only.
 */
export const useEarnDepositAlerts = (amount?: bigint | null) => {
  const { positionData } = useEarnPosition();

  const pendingAlert: DepositAlertEntry | null =
    positionData && positionData.pendingDepositsInWsteth > 0n
      ? {
          key: 'earn-pending-deposit',
          status: 'warning',
          blocking: true,
          title: (
            <>
              Your{' '}
              <FormatToken
                amount={positionData.strategyDepositOffsetInLockedEth}
                token="ETH"
              />{' '}
              deposit to Lido Earn strategy is pending. Additional deposits are
              not available until it&apos;s processed. This can take up to 24
              hours.
            </>
          ),
        }
      : null;

  const healingAlert: DepositAlertEntry | null =
    positionData &&
    amount &&
    positionData.assetShortfallInEth >= 1000n &&
    amount < positionData.assetShortfallInEth
      ? {
          key: 'earn-healing',
          status: 'warning',
          blocking: false,
          title: (
            <>
              Your deposited value will not be utilized in the DeFi strategy as
              it will be used to restore collateral dis-balance of{' '}
              <FormatToken
                amount={positionData.assetShortfallInEth}
                token="ETH"
              />{' '}
              and heal your position.<b> No value will be lost.</b>
            </>
          ),
        }
      : null;

  return [pendingAlert, healingAlert];
};
