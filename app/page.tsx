"use client"

import { useEffect, useMemo, useState } from "react"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import type { Flight } from "@/lib/data"
import { flightStatusMap } from "@/lib/flight-status"
import { loadFlights } from "@/lib/storage"

const dashboardStats = [
  {
    title: "Vuelos hoy",
    description: "Operaciones programadas para la jornada",
    value: "128",
  },
  {
    title: "Retrasos",
    description: "Vuelos con cambios en su hora estimada",
    value: "14",
  },
  {
    title: "Cancelados",
    description: "Operaciones suspendidas en el sistema",
    value: "3",
  },
]

const airlines = ["Avianca", "LATAM", "Wingo", "Satena", "Viva Air"]

export default function HomePage() {
  const [origin, setOrigin] = useState("")
  const [destination, setDestination] = useState("")
  const [date, setDate] = useState("")
  const [results, setResults] = useState<Flight[]>([])
  const [allFlights, setAllFlights] = useState<Flight[]>([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setAllFlights(loadFlights())
    }, 0)

    return () => window.clearTimeout(timeoutId)
  }, [])

  const airlineItems = useMemo(() => [...airlines, ...airlines], [])

  const handleSearch = () => {
    if (!origin.trim() || !destination.trim() || !date) {
      setMessage("Por favor completa todos los campos")
      setResults([])
      return
    }

    setMessage("")
    setLoading(true)

    window.setTimeout(() => {
      const normalizedOrigin = origin.trim().toLowerCase()
      const normalizedDestination = destination.trim().toLowerCase()

      const filteredFlights = allFlights.filter((flight) => {
        return (
          flight.origin.toLowerCase().includes(normalizedOrigin) &&
          flight.destination.toLowerCase().includes(normalizedDestination)
        )
      })

      setResults(filteredFlights)
      setLoading(false)

      if (filteredFlights.length === 0) {
        setMessage("No se encontraron vuelos disponibles")
      }
    }, 1000)
  }

  return (
    <section className="space-y-6">
      <div className="overflow-hidden rounded-[36px] border border-white/70 bg-white/80 p-5 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.45)] backdrop-blur md:p-6">
        <div className="grid gap-6 lg:grid-cols-[0.46fr_1fr]">
          <div className="rounded-[28px] bg-[linear-gradient(180deg,_rgba(255,255,255,0.95),_rgba(242,242,243,0.92))] p-4 shadow-[0_20px_40px_-28px_rgba(0,0,0,0.45)]">
            <div className="overflow-hidden rounded-[24px] bg-[#f1f1f1]">
              <Image
                src="/avion.jpeg"
                alt="Avión principal"
                width={900}
                height={900}
                className="h-full w-full object-cover"
                priority
              />
            </div>

            <div className="mt-4 space-y-2 px-1">
              <p className="text-sm font-medium text-muted-foreground">
                Diseño inspirado en plataformas premium de reserva
              </p>
              <p className="text-2xl font-semibold tracking-tight">
                Reserva tu próximo vuelo ahora
              </p>
            </div>
          </div>

          <div className="space-y-6 rounded-[30px] bg-[linear-gradient(180deg,_rgba(255,255,255,0.98),_rgba(242,242,243,0.98))] p-6 shadow-[0_24px_56px_-38px_rgba(0,0,0,0.45)] md:p-8">
            <div className="space-y-4 text-center lg:text-left">
              <div className="inline-flex rounded-full bg-black/5 px-4 py-2 text-sm font-medium text-muted-foreground">
                Plataforma aeroportuaria
              </div>

              <div className="space-y-3">
                <h2 className="text-4xl font-semibold uppercase tracking-tight text-balance md:text-6xl">
                  ¿A dónde quieres volar?
                </h2>
                <p className="max-w-2xl text-base leading-7 text-muted-foreground">
                  Encuentra vuelos disponibles y gestiona operaciones del
                  aeropuerto
                </p>
              </div>
            </div>

            <Card className="rounded-[28px] border-white/80 bg-white shadow-[0_25px_50px_-35px_rgba(0,0,0,0.6)]">
              <CardHeader className="space-y-2 pb-4">
                <CardTitle className="text-2xl">Buscar vuelos</CardTitle>
                <CardDescription>
                  Completa la información para consultar disponibilidad
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-[1fr_1fr_0.8fr_auto] md:items-end">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Origen</label>
                    <Input
                      placeholder="Ciudad de origen"
                      value={origin}
                      onChange={(event) => setOrigin(event.target.value)}
                      className="rounded-2xl border-black/10 bg-[#f7f7f7] shadow-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Destino</label>
                    <Input
                      placeholder="Ciudad de destino"
                      value={destination}
                      onChange={(event) => setDestination(event.target.value)}
                      className="rounded-2xl border-black/10 bg-[#f7f7f7] shadow-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Fecha</label>
                    <Input
                      type="date"
                      value={date}
                      onChange={(event) => setDate(event.target.value)}
                      className="rounded-2xl border-black/10 bg-[#f7f7f7] shadow-none"
                    />
                  </div>
                  <Button
                    size="lg"
                    className="h-11 rounded-2xl bg-black px-6 text-white hover:bg-black/90"
                    onClick={handleSearch}
                    disabled={loading}
                  >
                    Buscar vuelos
                  </Button>
                </div>

                {message ? (
                  <p className="text-sm text-rose-600">{message}</p>
                ) : null}
              </CardContent>
            </Card>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl bg-[#f7f7f7] p-5 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.05)]">
                <p className="text-sm text-muted-foreground">Rutas activas</p>
                <p className="mt-2 text-3xl font-semibold">46</p>
              </div>
              <div className="rounded-3xl bg-[#f7f7f7] p-5 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.05)]">
                <p className="text-sm text-muted-foreground">Salidas en curso</p>
                <p className="mt-2 text-3xl font-semibold">18</p>
              </div>
              <div className="rounded-3xl bg-[#f7f7f7] p-5 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.05)]">
                <p className="text-sm text-muted-foreground">Puertas operativas</p>
                <p className="mt-2 text-3xl font-semibold">24</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Card className="overflow-hidden rounded-[32px] border-white/80 bg-white/90 shadow-[0_24px_56px_-36px_rgba(0,0,0,0.45)]">
        <CardHeader className="space-y-2">
          <CardTitle>Aerolíneas disponibles</CardTitle>
          <CardDescription>
            Operadores conectados al sistema aeroportuario
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-hidden">
            <div className="animate-airlines flex min-w-max gap-4">
              {airlineItems.map((airline, index) => (
                <div
                  key={`${airline}-${index}`}
                  className="rounded-full border border-black/10 bg-[#f6f6f6] px-5 py-3 text-sm font-medium text-foreground shadow-sm"
                >
                  {airline}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        {dashboardStats.map((stat) => (
          <Card
            key={stat.title}
            className="rounded-[28px] border-white/80 bg-white/90 shadow-[0_24px_56px_-38px_rgba(0,0,0,0.45)]"
          >
            <CardHeader className="space-y-2">
              <CardDescription className="uppercase tracking-[0.2em]">
                Resumen
              </CardDescription>
              <CardTitle>{stat.title}</CardTitle>
              <CardDescription>{stat.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-semibold tracking-tight text-foreground">
                {stat.value}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="space-y-4">
        <div className="space-y-1">
          <h3 className="text-2xl font-semibold tracking-tight">
            Resultados de búsqueda
          </h3>
          <p className="text-sm text-muted-foreground">
            Revisa los vuelos coincidentes con tu consulta
          </p>
        </div>

        {loading ? (
          <Card className="rounded-[28px] border-white/80 bg-white/90 shadow-[0_24px_56px_-38px_rgba(0,0,0,0.45)]">
            <CardContent className="py-10 text-center text-sm text-muted-foreground">
              Buscando vuelos disponibles...
            </CardContent>
          </Card>
        ) : results.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {results.map((flight) => (
              <Card
                key={flight.id}
                className="rounded-[28px] border-white/80 bg-white/90 shadow-[0_24px_56px_-38px_rgba(0,0,0,0.45)] transition-transform hover:-translate-y-1 hover:shadow-[0_28px_64px_-36px_rgba(0,0,0,0.5)]"
              >
                <CardHeader className="space-y-2">
                  <CardDescription>Ruta</CardDescription>
                  <CardTitle>{flight.destination}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Hora:{" "}
                    <span className="font-medium text-foreground">
                      {flight.time}
                    </span>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Estado:{" "}
                    <span className="font-medium text-foreground">
                      {flightStatusMap[flight.status]}
                    </span>
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="rounded-[28px] border-dashed border-border bg-white/70 shadow-sm">
            <CardContent className="py-10 text-center text-sm text-muted-foreground">
              Realiza una búsqueda para ver vuelos disponibles
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  )
}
