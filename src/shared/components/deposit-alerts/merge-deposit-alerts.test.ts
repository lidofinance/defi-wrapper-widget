import { describe, expect, it } from 'vitest';
import {
  type DepositAlertEntry,
  mergeDepositAlerts,
} from './merge-deposit-alerts';

const alert = (key: string, blocking: boolean): DepositAlertEntry => ({
  key,
  blocking,
  status: blocking ? 'error' : 'warning',
  title: key,
});

describe('mergeDepositAlerts', () => {
  it('returns nothing for no alerts', () => {
    expect(mergeDepositAlerts([false, null, undefined])).toEqual({
      isDepositBlocked: false,
      alerts: [],
    });
  });

  it('shows all non-blocking alerts in order', () => {
    const result = mergeDepositAlerts([
      alert('a', false),
      false,
      alert('b', false),
    ]);
    expect(result.isDepositBlocked).toBe(false);
    expect(result.alerts.map((a) => a.key)).toEqual(['a', 'b']);
  });

  it('shows only the first blocking alert and hides warnings', () => {
    const result = mergeDepositAlerts([
      alert('low-tvl', false),
      alert('paused', true),
      alert('quarantine', true),
    ]);
    expect(result.isDepositBlocked).toBe(true);
    expect(result.alerts.map((a) => a.key)).toEqual(['paused']);
  });
});
