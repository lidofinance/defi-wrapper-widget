/**
 * Local mirror of `StvPool.previewDeposit` (`_convertToStv` with floor rounding):
 *   totalAssets == 0 ? 0 : assets * totalSupply / totalAssets
 *
 * Inputs must be read post-report (see `readWithReport`) so the result matches
 * what `depositETH` mints in the same tx as the report update.
 */
export const previewDepositStv = (
  assets: bigint,
  totalAssets: bigint,
  totalSupply: bigint,
): bigint => {
  if (totalAssets === 0n) return 0n;
  return (assets * totalSupply) / totalAssets;
};
