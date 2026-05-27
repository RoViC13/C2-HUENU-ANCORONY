import type { Evento } from '~/types/evento'

export interface Inscripcion {
  id: number
  nombre: string
  apellido: string
  email: string

  fechaRegistro: Date

  eventoId: number

  evento?: Evento
}