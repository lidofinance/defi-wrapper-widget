import { describe, it, expect } from 'vitest';
import {
  nonZeroDepositPreviewSchema,
  tokenAmountSchema,
  ZERO_DEPOSIT_PREVIEW_MESSAGE,
} from './zod-validation';

const ETH = 10n ** 18n;

describe('tokenAmountSchema', () => {
  describe('balance cap', () => {
    it('amount at balance passes', () => {
      const result = tokenAmountSchema(10n * ETH).safeParse(10n * ETH);
      expect(result.success).toBe(true);
    });

    it('amount above balance fails', () => {
      const result = tokenAmountSchema(10n * ETH).safeParse(11n * ETH);
      expect(result.success).toBe(false);
    });

    it('amount below balance passes', () => {
      const result = tokenAmountSchema(10n * ETH).safeParse(5n * ETH);
      expect(result.success).toBe(true);
    });
  });

  describe('zero and non-bigint', () => {
    it('amount = 0n fails (must be > 0)', () => {
      const result = tokenAmountSchema(10n * ETH).safeParse(0n);
      expect(result.success).toBe(false);
    });

    it('amount = 1n passes (minimum positive)', () => {
      const result = tokenAmountSchema(10n * ETH).safeParse(1n);
      expect(result.success).toBe(true);
    });

    it('non-bigint (number) fails', () => {
      const result = tokenAmountSchema(10n * ETH).safeParse(1);
      expect(result.success).toBe(false);
    });
  });

  describe('optional maxAmount cap', () => {
    it('amount at maxAmount passes', () => {
      const result = tokenAmountSchema(10n * ETH, 5n * ETH).safeParse(5n * ETH);
      expect(result.success).toBe(true);
    });

    it('amount above maxAmount fails with default message', () => {
      const result = tokenAmountSchema(10n * ETH, 5n * ETH).safeParse(6n * ETH);
      expect(result.success).toBe(false);
    });

    it('amount above maxAmount fails with custom message', () => {
      const result = tokenAmountSchema(
        10n * ETH,
        5n * ETH,
        'Custom limit error',
      ).safeParse(6n * ETH);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe('Custom limit error');
      }
    });

    it('maxAmount = undefined disables extra cap', () => {
      const result = tokenAmountSchema(10n * ETH, undefined).safeParse(
        10n * ETH,
      );
      expect(result.success).toBe(true);
    });
  });
});

describe('nonZeroDepositPreviewSchema', () => {
  const STV = 10n ** 27n;
  const schema = (totalAssets: bigint, totalSupply: bigint) =>
    nonZeroDepositPreviewSchema(tokenAmountSchema(100n * ETH), {
      totalAssets,
      totalSupply,
    });

  it('passes when deposit mints shares', () => {
    expect(schema(10n * ETH, 10n * STV).safeParse(ETH).success).toBe(true);
  });

  it('fails when pool has no assets', () => {
    const result = schema(0n, 10n * STV).safeParse(ETH);
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].message).toBe(ZERO_DEPOSIT_PREVIEW_MESSAGE);
  });

  it('fails when amount rounds to 0 shares', () => {
    expect(schema(3n, 1n).safeParse(1n).success).toBe(false);
  });
});
