import { parseEther } from 'viem';

export const MIN_GAS_AMOUNT_BALANCE = parseEther('0.01');
export const IMPERSONATION_BALANCE = parseEther('100');
// Headroom on top of the fork's current Mellow redeem demand: covers shares still
// pending a report plus the test's own requests.
export const MELLOW_VAULT_LIQUIDITY_HEADROOM = parseEther('1000');
