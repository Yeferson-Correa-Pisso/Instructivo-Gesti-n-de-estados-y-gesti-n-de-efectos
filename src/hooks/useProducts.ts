import { useEffect, useState } from 'react'
import { getProductos } from '../api/tiendaApi'
import type { Producto } from '../types/tienda'
import { useDebounce } from './useDebounce'

export function useProducts(termino: string) {
  const [productos, setProductos] = useState<Producto[]>([])
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const terminoDiferido = useDebounce(termino, 400)

  useEffect(() => {
    let ignorar = false
    setCargando(true)
    setError(null)
    getProductos(terminoDiferido)
      .then((datos) => { if (!ignorar) setProductos(datos) })
      .catch((e: Error) => { if (!ignorar) setError(e.message) })
      .finally(() => { if (!ignorar) setCargando(false) })
    return () => { ignorar = true }
  }, [terminoDiferido])

  const actualizarProducto = (editado: Producto) => {
    setProductos((anteriores) => anteriores.map((producto) => producto.id === editado.id ? editado : producto))
  }

  return { productos, cargando, error, actualizarProducto }
}
