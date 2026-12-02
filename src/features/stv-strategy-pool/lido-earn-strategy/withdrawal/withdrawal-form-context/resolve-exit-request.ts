type ResolveExitRequestArgs = {
  // user input, ETH
  amount: bigint;
  // form max: ETH value of the whole withdrawable strategy balance
  maxWithdrawableEth: bigint;
  // wstETH (= stETH shares) computed for `amount`
  requestedStethShares: bigint;
  // whole withdrawable strategy balance in wstETH (previewRedeem of earn shares, floored)
  strategyStethSharesBalance: bigint;
  // whole withdrawable strategy balance in Mellow shares (active + claimable deposit)
  totalEarnShares: bigint;
};

export type ExitRequest =
  | { method: 'requestExitByShares'; amount: bigint }
  | { method: 'requestExitByWsteth'; amount: bigint };

/**
 * Full exit redeems the exact Mellow share balance.
 * Round-tripping it through wstETH loses shares: previewRedeem floors shares→wstETH,
 * then previewWithdraw ceils wstETH→shares, which can land 1 share short of the balance
 * (whenever price > 1 share per wstETH or a redeem fee applies) and leave dust behind.
 * Requesting by shares equals the balance snapshot, so it can neither leave dust
 * nor exceed the balance.
 *
 * Partial exit stays wstETH-based; it is strictly below the balance, so the contract's
 * ceil rounding can't push it out of bounds.
 */
export const resolveExitRequest = ({
  amount,
  maxWithdrawableEth,
  requestedStethShares,
  strategyStethSharesBalance,
  totalEarnShares,
}: ResolveExitRequestArgs): ExitRequest => {
  const isFullExit =
    amount >= maxWithdrawableEth ||
    requestedStethShares >= strategyStethSharesBalance;

  if (isFullExit) {
    return { method: 'requestExitByShares', amount: totalEarnShares };
  }

  return { method: 'requestExitByWsteth', amount: requestedStethShares };
};
