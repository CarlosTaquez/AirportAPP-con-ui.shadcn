import {
  initialFlights,
  initialReservations,
  type Flight,
  type Reservation,
} from "@/lib/data"

export const FLIGHTS_STORAGE_KEY = "flights_data"
export const RESERVATIONS_STORAGE_KEY = "reservations_data"
export const FLIGHTS_UPDATED_EVENT = "flights-updated"

function isBrowser() {
  return typeof window !== "undefined"
}

export function ensureInitialStorageData() {
  if (!isBrowser()) {
    return
  }

  if (!window.localStorage.getItem(FLIGHTS_STORAGE_KEY)) {
    window.localStorage.setItem(
      FLIGHTS_STORAGE_KEY,
      JSON.stringify(initialFlights)
    )
  }

  if (!window.localStorage.getItem(RESERVATIONS_STORAGE_KEY)) {
    window.localStorage.setItem(
      RESERVATIONS_STORAGE_KEY,
      JSON.stringify(initialReservations)
    )
  }
}

export function loadFlights(): Flight[] {
  if (!isBrowser()) {
    return initialFlights
  }

  ensureInitialStorageData()

  const rawFlights = window.localStorage.getItem(FLIGHTS_STORAGE_KEY)
  return rawFlights ? (JSON.parse(rawFlights) as Flight[]) : initialFlights
}

export function saveFlights(flights: Flight[]) {
  if (!isBrowser()) {
    return
  }

  window.localStorage.setItem(FLIGHTS_STORAGE_KEY, JSON.stringify(flights))
  window.dispatchEvent(new CustomEvent(FLIGHTS_UPDATED_EVENT))
}

export function loadReservations(): Reservation[] {
  if (!isBrowser()) {
    return initialReservations
  }

  ensureInitialStorageData()

  const rawReservations = window.localStorage.getItem(RESERVATIONS_STORAGE_KEY)
  return rawReservations
    ? (JSON.parse(rawReservations) as Reservation[])
    : initialReservations
}

export function saveReservations(reservations: Reservation[]) {
  if (!isBrowser()) {
    return
  }

  window.localStorage.setItem(
    RESERVATIONS_STORAGE_KEY,
    JSON.stringify(reservations)
  )
}
