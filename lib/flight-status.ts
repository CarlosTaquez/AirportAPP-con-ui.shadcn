export const flightStatusMap = {
  on_time: "A tiempo",
  delayed: "Retrasado",
  cancelled: "Cancelado",
} as const

export type FlightStatus = keyof typeof flightStatusMap
