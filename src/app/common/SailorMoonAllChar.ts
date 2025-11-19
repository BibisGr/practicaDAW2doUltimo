export interface SMAllCharInterface {
  count: string
  data: personajes[]
}

export interface personajes {
  id: string
  nombre: string
  alias: string
  colores: string[]
  poderes: string[]
  armas: string[]
  mascota: Mascoum[]
}

export interface Mascoum {
  raza: string
  nombre: string
}