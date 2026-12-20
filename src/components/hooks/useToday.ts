import { useEffect, useState } from 'react'
import { addLeadingZero } from '../helper/formatTime'

/**
 * Format a date as DD-MM-YYYY (the format used by the AlAdhan API)
 */
export const formatDate = (date: Date): string =>
    `${addLeadingZero(date.getDate())}-${addLeadingZero(date.getMonth() + 1)}-${date.getFullYear()}`

/**
 * Get today's date, updated after midnight
 *
 * @returns {string} today's date as DD-MM-YYYY
 */

export const useToday = (): string => {
    const [today, setToday] = useState(() => formatDate(new Date()))

    useEffect(() => {
        const update = () => setToday(formatDate(new Date()))

        const now = new Date()
        const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
        const timer = setTimeout(update, nextMidnight.getTime() - now.getTime())

        // Timers can be delayed while the computer sleeps, so check again when the page is shown
        document.addEventListener('visibilitychange', update)

        return () => {
            clearTimeout(timer)
            document.removeEventListener('visibilitychange', update)
        }
    }, [today])

    return today
}
