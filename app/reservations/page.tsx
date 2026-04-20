"use client"

import { useEffect, useState } from "react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import type { Reservation } from "@/lib/data"
import { loadReservations } from "@/lib/storage"

export default function ReservationsPage() {
  const [passengerName, setPassengerName] = useState("")
  const [reservationCode, setReservationCode] = useState("")
  const [results, setResults] = useState<Reservation | null>(null)
  const [searchPerformed, setSearchPerformed] = useState(false)
  const [reservations, setReservations] = useState<Reservation[]>([])

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setReservations(loadReservations())
    }, 0)

    return () => window.clearTimeout(timeoutId)
  }, [])

  const handleSearch = () => {
    const normalizedPassenger = passengerName.trim().toLowerCase()
    const normalizedCode = reservationCode.trim().toLowerCase()

    const match = reservations.find((reservation) => {
      const passengerMatches = normalizedPassenger
        ? reservation.passengerName.toLowerCase().includes(normalizedPassenger)
        : true
      const codeMatches = normalizedCode
        ? reservation.reservationCode.toLowerCase().includes(normalizedCode)
        : true

      return passengerMatches && codeMatches
    })

    setResults(match ?? null)
    setSearchPerformed(true)
  }

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-3xl font-semibold tracking-tight">Reservas</h2>
        <p className="text-muted-foreground">
          Consulta y gestiona reservas de pasajeros
        </p>
      </div>

      <Card className="rounded-2xl border-white/70 bg-background/90 shadow-lg shadow-slate-200/60">
        <CardHeader className="space-y-2">
          <CardTitle>Buscar reserva</CardTitle>
          <CardDescription>
            Ingresa la informacion del pasajero o el codigo de reserva
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 md:grid-cols-[1fr_1fr_auto] md:items-end">
            <div className="space-y-2">
              <label className="text-sm font-medium">Nombre del pasajero</label>
              <Input
                placeholder="Nombre completo"
                value={passengerName}
                onChange={(event) => setPassengerName(event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Numero de reserva</label>
              <Input
                placeholder="Codigo de reserva"
                value={reservationCode}
                onChange={(event) => setReservationCode(event.target.value)}
              />
            </div>
            <Button
              size="lg"
              className="h-11 rounded-xl bg-sky-600 hover:bg-sky-700"
              onClick={handleSearch}
            >
              Buscar reserva
            </Button>
          </div>

          {results ? (
            <Card className="rounded-2xl border border-emerald-100 bg-emerald-50/70 shadow-sm">
              <CardContent className="grid gap-3 py-6 md:grid-cols-2">
                <div>
                  <p className="text-sm text-muted-foreground">Pasajero</p>
                  <p className="font-medium">{results.passengerName}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">
                    Codigo de reserva
                  </p>
                  <p className="font-medium">{results.reservationCode}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Destino</p>
                  <p className="font-medium">{results.destination}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Fecha</p>
                  <p className="font-medium">{results.date}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Estado</p>
                  <p className="font-medium">{results.status}</p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="rounded-2xl border border-dashed border-border bg-muted/40 p-10 text-center">
              <p className="text-sm text-muted-foreground">
                {searchPerformed
                  ? "No se encontró la reserva"
                  : "No hay reservas para mostrar"}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  )
}
