import { act } from 'react';
import { renderHook } from '@testing-library/react';
import { formatDate, useToday } from '../useToday';

describe('formatDate', () => {
  it('formats the date as DD-MM-YYYY', () => {
    expect(formatDate(new Date(2024, 0, 5))).toBe('05-01-2024');
    expect(formatDate(new Date(2024, 11, 25))).toBe('25-12-2024');
  });
});

describe('useToday', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date(2024, 6, 23, 23, 59, 0));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('returns today', () => {
    const { result } = renderHook(() => useToday());

    expect(result.current).toBe('23-07-2024');
  });

  it('updates after midnight', () => {
    const { result } = renderHook(() => useToday());

    act(() => {
      jest.advanceTimersByTime(60 * 1000);
    });

    expect(result.current).toBe('24-07-2024');
  });

  it('updates when the page becomes visible after midnight', () => {
    const { result } = renderHook(() => useToday());

    // Simulate a sleep that delayed the timer
    jest.setSystemTime(new Date(2024, 6, 24, 8, 0, 0));
    act(() => {
      document.dispatchEvent(new Event('visibilitychange'));
    });

    expect(result.current).toBe('24-07-2024');
  });
});
