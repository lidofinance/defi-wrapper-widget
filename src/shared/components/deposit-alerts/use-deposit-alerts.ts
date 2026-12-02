import type { ReactNode } from 'react';
import { useDefiWrapper, useDepositAvailability } from '@/modules/defi-wrapper';

export type DepositAlertEntry = {
  key: string;
  status: 'error' | 'warning';
  // blocking alerts disable the deposit form; only the top one is shown
  blocking: boolean;
  title: ReactNode;
};

type MaybeAlert = DepositAlertEntry | false | null | undefined;

type UseDepositAlertsArgs = {
  // pool-specific pause on top of wrapper deposit pause (e.g. minting/strategy pause)
  isPaused?: boolean;
  // pool-specific alerts, merged by priority after common blocking states
  poolAlerts?: MaybeAlert[];
};

const PAUSED_ALERT: DepositAlertEntry = {
  key: 'paused',
  status: 'error',
  blocking: true,
  title: 'Deposit is currently unavailable',
};

const QUARANTINE_ALERT: DepositAlertEntry = {
  key: 'quarantine',
  status: 'warning',
  blocking: true,
  title: 'Deposit is not available right now',
};

const LOW_TVL_ALERT: DepositAlertEntry = {
  key: 'low-tvl',
  status: 'warning',
  blocking: false,
  title:
    'The vault has a small amount of assets and the deposit rate might be skewed',
};

// entries are in priority order; any blocking entry hides everything else
export const mergeDepositAlerts = (candidates: MaybeAlert[]) => {
  const entries = candidates.filter(
    (entry): entry is DepositAlertEntry => !!entry,
  );
  const blockingAlert = entries.find((entry) => entry.blocking);

  return {
    isDepositBlocked: !!blockingAlert,
    alerts: blockingAlert ? [blockingAlert] : entries,
  };
};

/**
 * Single source of truth for deposit alerts and deposit blocking.
 * Priority: paused > quarantine > pool alerts > low TVL.
 * If any alert is blocking, only the highest-priority blocking one is shown.
 */
export const useDepositAlerts = ({
  isPaused = false,
  poolAlerts = [],
}: UseDepositAlertsArgs = {}) => {
  const { depositsPaused } = useDefiWrapper();
  const { data: availability } = useDepositAvailability();

  return mergeDepositAlerts([
    (depositsPaused || isPaused) && PAUSED_ALERT,
    availability?.isQuarantined && QUARANTINE_ALERT,
    ...poolAlerts,
    availability?.isLowTvl && LOW_TVL_ALERT,
  ]);
};
