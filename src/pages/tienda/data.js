export const PRODUCTOS = [
  {
    id: '1',
    nombre: 'Lámpara de mesa Nido',
    precio: 29990,
    categoria: 'Iluminación',
    descripcion: 'Lámpara regulable con base de roble y difusor de tela cruda.',
    emoji: '💡',
  },
  {
    id: '2',
    nombre: 'Silla de trabajo Junco',
    precio: 89990,
    categoria: 'Mobiliario',
    descripcion: 'Silla ergonómica con respaldo de malla y altura ajustable.',
    emoji: '🪑',
  },
  {
    id: '3',
    nombre: 'Set de tazas Barro',
    precio: 14990,
    categoria: 'Cocina',
    descripcion: 'Cuatro tazas de cerámica hechas a mano, distintas entre sí.',
    emoji: '🍵',
  },
  {
    id: '4',
    nombre: 'Organizador de escritorio Rejilla',
    precio: 19990,
    categoria: 'Oficina',
    descripcion: 'Estructura metálica para carpetas, cables y accesorios sueltos.',
    emoji: '🗂️',
  },
]

export function formatearPrecio(valor) {
  return valor.toLocaleString('es-CL', { style: 'currency', currency: 'CLP' })
}
