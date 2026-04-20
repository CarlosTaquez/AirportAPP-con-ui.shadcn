"use client"

import { useEffect, useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { Flight } from "@/lib/data"
import { flightStatusMap } from "@/lib/flight-status"
import { loadFlights, saveFlights } from "@/lib/storage"

const emptyForm = {
  destination: "",
  time: "",
  status: "on_time" as Flight["status"],
  gate: "",
}

export default function FlightsPage() {
  const [flights, setFlights] = useState<Flight[]>([])
  const [form, setForm] = useState(emptyForm)
  const [editingFlight, setEditingFlight] = useState<Flight | null>(null)

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setFlights(loadFlights())
    }, 0)

    return () => window.clearTimeout(timeoutId)
  }, [])

  const updateFormField = (
    field: keyof typeof emptyForm,
    value: string | Flight["status"]
  ) => {
    setForm((currentForm) => ({
      ...currentForm,
      [field]: value,
    }))
  }

  const resetForm = () => {
    setForm(emptyForm)
    setEditingFlight(null)
  }

  const handleSubmit = () => {
    if (!form.destination.trim() || !form.time || !form.gate.trim()) {
      return
    }

    if (editingFlight) {
      const updatedFlights = flights.map((flight) =>
        flight.id === editingFlight.id
          ? {
              ...flight,
              destination: form.destination.trim(),
              time: form.time,
              status: form.status,
              gate: form.gate.trim().toUpperCase(),
            }
          : flight
      )

      setFlights(updatedFlights)
      saveFlights(updatedFlights)
      resetForm()
      return
    }

    const newFlight: Flight = {
      id: Date.now(),
      origin: "Bogota",
      destination: form.destination.trim(),
      time: form.time,
      status: form.status,
      gate: form.gate.trim().toUpperCase(),
    }

    const nextFlights = [...flights, newFlight]
    setFlights(nextFlights)
    saveFlights(nextFlights)
    resetForm()
  }

  const handleEdit = (flight: Flight) => {
    setEditingFlight(flight)
    setForm({
      destination: flight.destination,
      time: flight.time,
      status: flight.status,
      gate: flight.gate,
    })
  }

  const handleDelete = (flightId: number) => {
    const nextFlights = flights.filter((flight) => flight.id !== flightId)
    setFlights(nextFlights)
    saveFlights(nextFlights)

    if (editingFlight?.id === flightId) {
      resetForm()
    }
  }

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-3xl font-semibold tracking-tight">Vuelos</h2>
        <p className="text-muted-foreground">
          Administra las salidas programadas del aeropuerto
        </p>
      </div>

      <Card className="rounded-2xl border-white/70 bg-background/90 shadow-lg shadow-slate-200/60">
        <CardHeader className="space-y-2">
          <CardTitle>
            {editingFlight ? "Editar vuelo" : "Agregar vuelo"}
          </CardTitle>
          <CardDescription>
            Completa la informacion para actualizar la programacion
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Destino</label>
              <Input
                placeholder="Ciudad de destino"
                value={form.destination}
                onChange={(event) =>
                  updateFormField("destination", event.target.value)
                }
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Hora</label>
              <Input
                type="time"
                value={form.time}
                onChange={(event) => updateFormField("time", event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Estado</label>
              <select
                className="flex h-11 w-full rounded-xl border border-border bg-background px-4 text-sm shadow-sm outline-none transition focus-visible:border-sky-500 focus-visible:ring-4 focus-visible:ring-sky-500/10"
                value={form.status}
                onChange={(event) =>
                  updateFormField("status", event.target.value as Flight["status"])
                }
              >
                {Object.entries(flightStatusMap).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Puerta</label>
              <Input
                placeholder="A1"
                value={form.gate}
                onChange={(event) => updateFormField("gate", event.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              className="rounded-xl bg-sky-600 hover:bg-sky-700"
              onClick={handleSubmit}
            >
              {editingFlight ? "Actualizar vuelo" : "Agregar vuelo"}
            </Button>
            {editingFlight ? (
              <Button variant="outline" className="rounded-xl" onClick={resetForm}>
                Cancelar edición
              </Button>
            ) : null}
          </div>
        </CardContent>
      </Card>

      <Card className="overflow-hidden rounded-2xl border-white/70 bg-background/90 shadow-lg shadow-slate-200/60">
        <CardHeader className="space-y-2">
          <CardTitle>Lista de vuelos</CardTitle>
          <CardDescription>
            Consulta, edita o elimina vuelos registrados
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Destino</TableHead>
                <TableHead>Hora</TableHead>
                <TableHead>Puerta</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {flights.map((flight) => (
                <TableRow key={flight.id}>
                  <TableCell className="font-medium">
                    {flight.destination}
                  </TableCell>
                  <TableCell>{flight.time}</TableCell>
                  <TableCell>{flight.gate}</TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      {flightStatusMap[flight.status]}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="rounded-xl"
                        onClick={() => handleEdit(flight)}
                      >
                        Editar
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        className="rounded-xl"
                        onClick={() => handleDelete(flight.id)}
                      >
                        Eliminar
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </section>
  )
}
