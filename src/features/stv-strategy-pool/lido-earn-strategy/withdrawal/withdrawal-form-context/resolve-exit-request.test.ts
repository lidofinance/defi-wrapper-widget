import { describe, expect, it } from 'vitest';
import { resolveExitRequest } from './resolve-exit-request';

const base = {
  amount: 5n,
  maxWithdrawableEth: 10n,
  requestedStethShares: 50n,
  strategyStethSharesBalance: 100n,
  totalEarnShares: 120n,
};

describe('resolveExitRequest', () => {
  it('partial exit requests by wstETH', () => {
    expect(resolveExitRequest(base)).toEqual({
      method: 'requestExitByWsteth',
      amount: 50n,
    });
  });

  it('max amount requests the exact Mellow share balance', () => {
    expect(
      resolveExitRequest({
        ...base,
        amount: 10n,
        // computed wstETH may round below the balance on max
        requestedStethShares: 99n,
      }),
    ).toEqual({ method: 'requestExitByShares', amount: 120n });
  });

  it('computed wstETH reaching the balance is a full exit', () => {
    expect(resolveExitRequest({ ...base, requestedStethShares: 101n })).toEqual(
      { method: 'requestExitByShares', amount: 120n },
    );
  });
});
