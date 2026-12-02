import { useWatch } from 'react-hook-form';
import { useStvStrategy } from '@/modules/defi-wrapper';
import { DepositAlerts } from '@/shared/components/deposit-alerts';
import { useEarnStrategy } from '../hooks';
import type { DepositFormValues } from './deposit-form-context/types';
import { useEarnDepositAlerts } from './use-earn-deposit-alerts';

export const useEarnDepositPaused = () => {
  const { mintingPaused } = useStvStrategy();
  const { data: earnStrategy } = useEarnStrategy();
  // strategy deposit always mints, so minting pause blocks it
  return mintingPaused || !!earnStrategy?.state.isDepositPaused;
};

export const EarnDepositAlerts = () => {
  const amount = useWatch<DepositFormValues, 'amount'>({ name: 'amount' });
  const isPaused = useEarnDepositPaused();
  const poolAlerts = useEarnDepositAlerts(amount);

  return <DepositAlerts isPaused={isPaused} poolAlerts={poolAlerts} />;
};
