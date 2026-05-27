import type { Inscripcion } from '~/types/inscripcion'

export interface Evento {
  id: number
  titulo: string
  fecha: Date
  lugar: string
  imagen: string
  valor: number

  inscripciones?: Inscripcion[]

  _count?: {
    inscripciones: number
  }
}