import { describe, expect, it } from 'vitest';
import { ZERO_DEPOSIT_PREVIEW_MESSAGE } from '@/shared/hook-form/validation/zod-validation';
import {
  assertDepositAvailable,
  DEPOSIT_QUARANTINE_MESSAGE,
  DepositUnavailableError,
} from './deposit-availability';

const ETH = 10n ** 18n;
const STV = 10n ** 27n;

const pool = (
  overrides: Partial<Parameters<typeof assertDepositAvailable>[0]> = {},
) => ({
  isQuarantined: false,
  totalAssets: 10n * ETH,
  totalSupply: 10n * STV,
  ...overrides,
});

describe('assertDepositAvailable', () => {
  it('passes for healthy pool', () => {
    expect(() => assertDepositAvailable(pool(), ETH)).not.toThrow();
  });

  it('throws on quarantine', () => {
    expect(() =>
      assertDepositAvailable(pool({ isQuarantined: true }), ETH),
    ).toThrow(new DepositUnavailableError(DEPOSIT_QUARANTINE_MESSAGE));
  });

  it('quarantine takes priority over zero preview', () => {
    expect(() =>
      assertDepositAvailable(
        pool({ isQuarantined: true, totalAssets: 0n }),
        ETH,
      ),
    ).toThrow(DEPOSIT_QUARANTINE_MESSAGE);
  });

  it('throws when pool has no assets (0 stv)', () => {
    expect(() =>
      assertDepositAvailable(pool({ totalAssets: 0n }), ETH),
    ).toThrow(ZERO_DEPOSIT_PREVIEW_MESSAGE);
  });

  it('throws when amount rounds to 0 stv', () => {
    expect(() =>
      assertDepositAvailable(pool({ totalAssets: 3n, totalSupply: 1n }), 1n),
    ).toThrow(DepositUnavailableError);
  });
});
