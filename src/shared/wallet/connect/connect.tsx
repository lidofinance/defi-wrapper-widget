import { FC, useCallback } from 'react';
import { useConnectionFlow } from 'reef-knot';
import { Button, ButtonProps } from '@chakra-ui/react';

export const Connect: FC<ButtonProps> = (props) => {
  const { onClick, ...rest } = props;
  const { startConnection } = useConnectionFlow();

  const handleClick = useCallback(() => {
    void startConnection();
  }, [startConnection]);

  return (
    <Button onClick={handleClick} data-testid="connectBtn" {...rest}>
      Connect wallet
    </Button>
  );
};
