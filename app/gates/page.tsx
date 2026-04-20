"use client"

import { useEffect, useMemo, useState } from "react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { Flight } from "@/lib/data"
import { FLIGHTS_UPDATED_EVENT, loadFlights } from "@/lib/storage"

const defaultGateNames = ["A1", "A4", "B2", "B3", "C2", "D1", "D5"]

export default function GatesPage() {
  const [flights, setFlights] = useState<Flight[]>([])

  useEffect(() => {
    const syncFlights = () => {
      setFlights(loadFlights())
    }

    const timeoutId = window.setTimeout(() => {
      syncFlights()
    }, 0)

    window.addEventListener(FLIGHTS_UPDATED_EVENT, syncFlights)
    window.addEventListener("storage", syncFlights)

    return () => {
      window.clearTimeout(timeoutId)
      window.removeEventListener(FLIGHTS_UPDATED_EVENT, syncFlights)
      window.removeEventListener("storage", syncFlights)
    }
  }, [])

  const gates = useMemo(() => {
    const gateNames = Array.from(
      new Set([
        ...defaultGateNames,
        ...flights
          .map((flight) => flight.gate.trim().toUpperCase())
          .filter(Boolean),
      ])
    ).sort((leftGate, rightGate) => leftGate.localeCompare(rightGate))

    return gateNames.map((gateName) => {
      const assignedFlight = flights.find((flight) => flight.gate === gateName)

      return {
        gate: gateName,
        status: assignedFlight ? "Ocupada" : "Disponible",
        flight: assignedFlight
          ? `${assignedFlight.origin} - ${assignedFlight.destination}`
          : "Sin asignacion",
      }
    })
  }, [flights])

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-3xl font-semibold tracking-tight">
          Puertas de embarque
        </h2>
        <p className="text-muted-foreground">
          Consulta la asignacion actual de puertas del aeropuerto
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {gates.map((item) => {
          const isAvailable = item.status === "Disponible"

          return (
            <Card
              key={item.gate}
              className="rounded-2xl border-white/70 bg-background/90 shadow-lg shadow-slate-200/60 transition-transform hover:-translate-y-1 hover:shadow-xl"
            >
              <CardHeader className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <CardDescription>Puerta</CardDescription>
                    <CardTitle className="mt-1 text-3xl">{item.gate}</CardTitle>
                  </div>
                  <Badge
                    className={
                      isAvailable
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-rose-100 text-rose-700"
                    }
                  >
                    {item.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-sm text-muted-foreground">Vuelo asignado</p>
                <p className="text-lg font-medium">{item.flight}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
