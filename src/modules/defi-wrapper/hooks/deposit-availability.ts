// Pure deposit-gating logic; kept free of env/config imports so it is testable standalone.
import { parseEther } from 'viem';
import { DisplayableError } from '@/modules/vaults/consts/errors';
import { ZERO_DEPOSIT_PREVIEW_MESSAGE } from '@/shared/hook-form/validation/zod-validation';
import { previewDepositStv } from '@/utils/preview-deposit';

// below this pool TVL a single deposit/rounding can noticeably move the stv rate
export const LOW_TVL_DEPOSIT_THRESHOLD = parseEther('0.1');

export const DEPOSIT_QUARANTINE_MESSAGE = 'Deposit is not available right now';

export class DepositUnavailableError extends DisplayableError {
  constructor(message: string) {
    super(message, false);
    this.name = 'DepositUnavailable';
  }
}

export type DepositAvailability = {
  isQuarantined: boolean;
  totalAssets: bigint;
  totalSupply: bigint;
  isLowTvl: boolean;
};

/**
 * Throws if a deposit of `amount` must not be sent given the pool state:
 * vault is quarantined or the deposit would mint 0 stv.
 */
export const assertDepositAvailable = (
  {
    isQuarantined,
    totalAssets,
    totalSupply,
  }: Pick<DepositAvailability, 'isQuarantined' | 'totalAssets' | 'totalSupply'>,
  amount: bigint,
) => {
  if (isQuarantined) {
    throw new DepositUnavailableError(DEPOSIT_QUARANTINE_MESSAGE);
  }
  if (previewDepositStv(amount, totalAssets, totalSupply) === 0n) {
    throw new DepositUnavailableError(ZERO_DEPOSIT_PREVIEW_MESSAGE);
  }
};
