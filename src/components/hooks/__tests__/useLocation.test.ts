import { act } from 'react';
import { renderHook } from '@testing-library/react';
import { DEFAULT_LOCATION, LOCATION_TIMEOUT, useLocation } from '../useLocation';

const mockGeolocation = {
  getCurrentPosition: jest.fn(),
};

const setGeolocation = (value: unknown) =>
  Object.defineProperty(global.navigator, 'geolocation', {
    value,
    configurable: true,
    writable: true,
  });

const position = {
  coords: {
    latitude: 51.5074,
    longitude: -0.1278,
    altitude: null,
    accuracy: 100,
    altitudeAccuracy: null,
    heading: null,
    speed: null,
  },
  timestamp: Date.now(),
};

describe('useLocation', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.clearAllMocks();
    setGeolocation(mockGeolocation);
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('returns null while the location is being detected', () => {
    const { result } = renderHook(() => useLocation());

    expect(result.current).toBeNull();
    expect(mockGeolocation.getCurrentPosition).toHaveBeenCalledTimes(1);
  });

  it('asks for the location only once', () => {
    const { rerender } = renderHook(() => useLocation());

    rerender();
    rerender();

    expect(mockGeolocation.getCurrentPosition).toHaveBeenCalledTimes(1);
  });

  it('returns the location on success', () => {
    const { result } = renderHook(() => useLocation());
    const success = mockGeolocation.getCurrentPosition.mock.calls[0][0];

    act(() => success(position));

    expect(result.current).toEqual({ latitude: 51.5074, longitude: -0.1278 });
  });

  it('returns the default location on error', () => {
    const { result } = renderHook(() => useLocation());
    const error = mockGeolocation.getCurrentPosition.mock.calls[0][1];

    act(() => error({ code: 1, message: 'User denied Geolocation' }));

    expect(result.current).toEqual(DEFAULT_LOCATION);
  });

  it('returns the default location if detecting takes too long', () => {
    const { result } = renderHook(() => useLocation());

    act(() => {
      jest.advanceTimersByTime(LOCATION_TIMEOUT);
    });

    expect(result.current).toEqual(DEFAULT_LOCATION);
  });

  it('uses the location if it arrives after the timeout', () => {
    const { result } = renderHook(() => useLocation());
    const success = mockGeolocation.getCurrentPosition.mock.calls[0][0];

    act(() => {
      jest.advanceTimersByTime(LOCATION_TIMEOUT);
    });
    act(() => success(position));

    expect(result.current).toEqual({ latitude: 51.5074, longitude: -0.1278 });
  });

  it('ignores the location after unmounting', () => {
    const { result, unmount } = renderHook(() => useLocation());
    const [success, error] = mockGeolocation.getCurrentPosition.mock.calls[0];

    unmount();
    success(position);
    error({ code: 1, message: 'User denied Geolocation' });

    expect(result.current).toBeNull();
  });

  it('returns the default location if geolocation is not supported', () => {
    setGeolocation(undefined);

    const { result } = renderHook(() => useLocation());

    expect(result.current).toEqual(DEFAULT_LOCATION);
  });
});
