import { useEffect, useState } from 'react'

export interface FetchState<T> {
    // true once data has been fetched; stays true while refetching
    loaded: boolean
    data: T | null
    error: Error | null
}

// Wait before retrying a failed request
export const RETRY_DELAY = 30000

/**
 * Fetching data from API
 *
 * Cancels the previous request when the URL changes and retries failed requests.
 *
 * @param {string | null} url  the URL for the API, or null to wait
 * @returns {FetchState} the state of the fetching and the fetched data
 *
 */

export const useFetch = <T>(url: string | null): FetchState<T> => {
    const [state, setState] = useState<FetchState<T>>({ loaded: false, data: null, error: null })
    const [attempt, setAttempt] = useState(0)

    useEffect(() => {
        if (!url) return

        const controller = new AbortController()
        let retryTimer: ReturnType<typeof setTimeout> | undefined

        fetch(url, { signal: controller.signal })
            .then(response => {
                if (!response.ok) throw new Error(`Request failed with status ${response.status}`)
                return response.json()
            })
            .then(json => setState({ loaded: true, data: json.data, error: null }))
            .catch((error: Error) => {
                if (controller.signal.aborted) return
                setState(current => ({ ...current, error }))
                retryTimer = setTimeout(() => setAttempt(n => n + 1), RETRY_DELAY)
            })

        return () => {
            controller.abort()
            clearTimeout(retryTimer)
        }
    }, [url, attempt])

    return state
}
