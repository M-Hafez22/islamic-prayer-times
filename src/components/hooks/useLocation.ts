import { useEffect, useState } from 'react'

export interface Coordinates {
    latitude: number
    longitude: number
}

// Cairo, used when the location is blocked, unsupported or takes too long
export const DEFAULT_LOCATION: Coordinates = { latitude: 30.008, longitude: 31.2194 }

// How long to wait for the location before falling back to the default one
export const LOCATION_TIMEOUT = 5000

/**
 * Get the Current location of the user
 *
 * @returns {Coordinates | null} the location, or null while it is being detected
 */

export const useLocation = (): Coordinates | null => {
    const [location, setLocation] = useState<Coordinates | null>(null)

    useEffect(() => {
        if (!navigator.geolocation) {
            setLocation(DEFAULT_LOCATION)
            return
        }

        let active = true
        const fallBack = () => setLocation(current => current ?? DEFAULT_LOCATION)

        // The permission prompt can stay open forever, so don't wait for it
        const timer = setTimeout(fallBack, LOCATION_TIMEOUT)

        navigator.geolocation.getCurrentPosition(
            ({ coords }) => {
                clearTimeout(timer)
                if (active) setLocation({ latitude: coords.latitude, longitude: coords.longitude })
            },
            () => {
                clearTimeout(timer)
                if (active) fallBack()
            }
        )

        return () => {
            active = false
            clearTimeout(timer)
        }
    }, [])

    return location
}
