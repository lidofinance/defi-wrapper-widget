import type { ReactNode } from 'react';

// kept free of app/module imports so it can be unit-tested without env config

export type DepositAlertEntry = {
  key: string;
  status: 'error' | 'warning';
  // blocking alerts disable the deposit form; only the top one is shown
  blocking: boolean;
  title: ReactNode;
};

export type MaybeDepositAlert = DepositAlertEntry | false | null | undefined;

// entries are in priority order; any blocking entry hides everything else
export const mergeDepositAlerts = (candidates: MaybeDepositAlert[]) => {
  const entries = candidates.filter(
    (entry): entry is DepositAlertEntry => !!entry,
  );
  const blockingAlert = entries.find((entry) => entry.blocking);

  return {
    isDepositBlocked: !!blockingAlert,
    alerts: blockingAlert ? [blockingAlert] : entries,
  };
};
