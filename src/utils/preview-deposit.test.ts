import { describe, expect, it } from 'vitest';
import { previewDepositStv } from './preview-deposit';

const ETH = 10n ** 18n;
const STV = 10n ** 27n;

describe('previewDepositStv', () => {
  it('returns 0 when pool has no assets', () => {
    expect(previewDepositStv(ETH, 0n, 100n * STV)).toBe(0n);
  });

  it('returns 0 when pool has no supply', () => {
    expect(previewDepositStv(ETH, 10n * ETH, 0n)).toBe(0n);
  });

  it('converts at 1:1 rate (18 → 27 decimals)', () => {
    expect(previewDepositStv(ETH, 10n * ETH, 10n * STV)).toBe(STV);
  });

  it('rounds down', () => {
    // 1 wei at rate 3 assets : 1 stv-wei → 0.33 → 0
    expect(previewDepositStv(1n, 3n, 1n)).toBe(0n);
    expect(previewDepositStv(5n, 3n, 1n)).toBe(1n);
  });
});
