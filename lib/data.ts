import type { FlightStatus } from "@/lib/flight-status"

export interface Flight {
  id: number
  origin: string
  destination: string
  time: string
  status: FlightStatus
  gate: string
}

export interface Reservation {
  id: number
  passengerName: string
  reservationCode: string
  destination: string
  date: string
  status: "Confirmada" | "Pendiente" | "Check-in realizado"
}

export const initialFlights: Flight[] = [
  {
    id: 1,
    origin: "Bogota",
    destination: "Medellin",
    time: "06:30",
    status: "on_time",
    gate: "A1",
  },
  {
    id: 2,
    origin: "Bogota",
    destination: "Cali",
    time: "08:15",
    status: "delayed",
    gate: "B3",
  },
  {
    id: 3,
    origin: "Bogota",
    destination: "Cartagena",
    time: "10:40",
    status: "on_time",
    gate: "C2",
  },
  {
    id: 4,
    origin: "Bogota",
    destination: "Barranquilla",
    time: "13:05",
    status: "cancelled",
    gate: "A4",
  },
  {
    id: 5,
    origin: "Bogota",
    destination: "Bucaramanga",
    time: "17:20",
    status: "delayed",
    gate: "D1",
  },
]

export const initialReservations: Reservation[] = [
  {
    id: 1,
    passengerName: "Laura Gomez",
    reservationCode: "BOG123",
    destination: "Medellin",
    date: "2026-04-25",
    status: "Confirmada",
  },
  {
    id: 2,
    passengerName: "Carlos Ramirez",
    reservationCode: "BOG456",
    destination: "Cartagena",
    date: "2026-04-28",
    status: "Pendiente",
  },
  {
    id: 3,
    passengerName: "Sofia Martinez",
    reservationCode: "BOG789",
    destination: "Cali",
    date: "2026-05-02",
    status: "Check-in realizado",
  },
]
