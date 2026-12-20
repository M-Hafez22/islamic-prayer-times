import { act } from 'react';
import { renderHook, waitFor } from '@testing-library/react';
import { RETRY_DELAY, useFetch } from '../useFetch';

const response = (body: unknown, ok = true, status = 200) =>
  Promise.resolve({ ok, status, json: () => Promise.resolve(body) } as Response);

describe('useFetch', () => {
  let mockFetch: jest.SpyInstance;

  beforeEach(() => {
    mockFetch = jest.spyOn(global, 'fetch');
  });

  afterEach(() => {
    mockFetch.mockRestore();
    jest.useRealTimers();
  });

  it('fetches data from an API and returns the data and loading state', async () => {
    mockFetch.mockImplementation(() => response({ data: 'test data' }));

    const { result } = renderHook(() => useFetch<string>('https://test.com'));

    expect(result.current).toEqual({ loaded: false, data: null, error: null });

    await waitFor(() => expect(result.current.loaded).toBe(true));
    expect(result.current.data).toBe('test data');
    expect(mockFetch).toHaveBeenCalledWith('https://test.com', expect.anything());
  });

  it('waits while the URL is null', () => {
    const { result } = renderHook(() => useFetch<string>(null));

    expect(mockFetch).not.toHaveBeenCalled();
    expect(result.current.loaded).toBe(false);
  });

  it('returns an error when the response is not ok', async () => {
    mockFetch.mockImplementation(() => response({}, false, 500));

    const { result } = renderHook(() => useFetch<string>('https://test.com'));

    await waitFor(() => expect(result.current.error).not.toBeNull());
    expect(result.current.error?.message).toBe('Request failed with status 500');
    expect(result.current.loaded).toBe(false);
  });

  it('retries after a failed request', async () => {
    jest.useFakeTimers();
    mockFetch
      .mockImplementationOnce(() => Promise.reject(new Error('Network error')))
      .mockImplementation(() => response({ data: 'test data' }));

    const { result } = renderHook(() => useFetch<string>('https://test.com'));

    await waitFor(() => expect(result.current.error?.message).toBe('Network error'));

    act(() => {
      jest.advanceTimersByTime(RETRY_DELAY);
    });

    await waitFor(() => expect(result.current.data).toBe('test data'));
    expect(result.current.error).toBeNull();
    expect(mockFetch).toHaveBeenCalledTimes(2);
  });

  it('cancels the previous request when the URL changes', async () => {
    mockFetch.mockImplementation((url: string) => response({ data: url }));

    const { result, rerender } = renderHook(({ url }) => useFetch<string>(url), {
      initialProps: { url: 'https://first.com' },
    });
    const firstSignal: AbortSignal = mockFetch.mock.calls[0][1].signal;

    rerender({ url: 'https://second.com' });

    expect(firstSignal.aborted).toBe(true);
    await waitFor(() => expect(result.current.data).toBe('https://second.com'));
  });

  it('ignores a request cancelled by unmounting', async () => {
    jest.useFakeTimers();
    mockFetch.mockImplementation((_url: string, { signal }: RequestInit) =>
      new Promise((_resolve, reject) => {
        signal?.addEventListener('abort', () => reject(new Error('Aborted')));
      })
    );

    const { result, unmount } = renderHook(() => useFetch<string>('https://test.com'));
    unmount();
    await Promise.resolve();

    expect(result.current.error).toBeNull();
    expect(jest.getTimerCount()).toBe(0);
  });
});
