import { VStack } from '@chakra-ui/react';
import { WITHDRAWAL_WAITING_TIME } from '@/consts/text';
import { WithdrawalPausedAlert } from '@/shared/components/paused-alert';
import { FormContainer } from '@/shared/hook-form/container';
import { SubmitButton } from '@/shared/hook-form/controls';
import { WaitingTime } from '@/shared/wrapper/withdrawal/waiting-time';

import { useEarnStrategy } from '../hooks';
import { VaultStatus } from '../vault-status';

import { PendingDepositWarning } from './deposit-pending-warning';
import { PositionHealthWarning } from './position-health-warning';
import { WithdrawalFormProvider } from './withdrawal-form-context';
import { WithdrawalInputGroup } from './withdrawal-input-group';

export const Withdrawal = () => {
  const { data: earnStrategy } = useEarnStrategy();
  return (
    <WithdrawalFormProvider>
      <FormContainer>
        <WithdrawalPausedAlert
          isPaused={earnStrategy?.state.isWithdrawalPaused}
        />
        <VStack align="stretch" gap={6}>
          <VaultStatus />
          <WithdrawalInputGroup />
          <PendingDepositWarning />
          <PositionHealthWarning />
          <WaitingTime waitingTime={WITHDRAWAL_WAITING_TIME} />
          <SubmitButton>Withdraw from Strategy</SubmitButton>
        </VStack>
      </FormContainer>
    </WithdrawalFormProvider>
  );
};
