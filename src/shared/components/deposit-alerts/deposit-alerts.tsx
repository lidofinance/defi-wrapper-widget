import { Alert, VStack } from '@chakra-ui/react';
import { useDepositAlerts } from './use-deposit-alerts';

type DepositAlertsProps = Parameters<typeof useDepositAlerts>[0];

export const DepositAlerts = (props: DepositAlertsProps) => {
  const { alerts } = useDepositAlerts(props);

  if (alerts.length === 0) return null;

  return (
    <VStack align="stretch" gap={2}>
      {alerts.map(({ key, status, title }) => (
        <Alert.Root key={key} status={status}>
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>{title}</Alert.Title>
          </Alert.Content>
        </Alert.Root>
      ))}
    </VStack>
  );
};
