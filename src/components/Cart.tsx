import { useState, type Dispatch, type SetStateAction } from 'react'
import type { ItemCarrito, Producto } from '../types/tienda'

type EstadoEnvio = 'listo' | 'enviando' | 'enviado'
interface Props { productos: Producto[]; items: ItemCarrito[]; setItems: Dispatch<SetStateAction<ItemCarrito[]>> }

function Cart({ productos, items, setItems }: Props) {
  const [estado, setEstado] = useState<EstadoEnvio>('listo')
  const total = items.reduce((acum, item) => acum + item.precio * item.cantidad, 0)
  const unidades = items.reduce((acum, item) => acum + item.cantidad, 0)
  const agregar = (producto: Producto) => setItems((anteriores) => {
    const existente = anteriores.find((item) => item.productoId === producto.id)
    return existente ? anteriores.map((item) => item.productoId === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item) : [...anteriores, { productoId: producto.id, nombre: producto.nombre, precio: producto.precio, cantidad: 1 }]
  })
  const cambiarCantidad = (productoId: number, delta: number) => setItems((anteriores) => anteriores.map((item) => item.productoId === productoId ? { ...item, cantidad: item.cantidad + delta } : item).filter((item) => item.cantidad > 0))
  const quitar = (productoId: number) => setItems((anteriores) => anteriores.filter((item) => item.productoId !== productoId))
  const enviar = () => { setEstado('enviando'); window.setTimeout(() => setEstado('enviado'), 1500) }
  const ocupado = estado === 'enviando'

  return <section className="card border-0 shadow-sm"><div className="card-body">
    <div className="d-flex justify-content-between"><h2 className="h5">Venta actual</h2><span className="badge text-bg-light">{items.length} artículos · {unidades} unidades</span></div>
    {items.length === 0 ? <p className="text-muted">Agrega productos desde el detalle.</p> : <ul className="list-group mb-3">{items.map((item) => <li className="list-group-item d-flex justify-content-between align-items-center gap-2" key={item.productoId}><span className="text-truncate">{item.nombre}</span><span className="d-flex align-items-center gap-1"><button className="btn btn-sm btn-outline-secondary" disabled={ocupado} onClick={() => cambiarCantidad(item.productoId, -1)}>-</button><strong>{item.cantidad}</strong><button className="btn btn-sm btn-outline-secondary" disabled={ocupado} onClick={() => cambiarCantidad(item.productoId, 1)}>+</button><button className="btn btn-sm btn-outline-danger" disabled={ocupado} onClick={() => quitar(item.productoId)}>Quitar</button></span></li>)}</ul>}
    <p className="h5">Total: ${total.toLocaleString('es-CO')}</p>
    <div className="d-flex flex-wrap gap-2"><button className="btn btn-outline-secondary" disabled={ocupado || items.length === 0} onClick={() => setItems([])}>Vaciar carrito</button><button className="btn btn-primary" disabled={ocupado || items.length === 0} onClick={enviar}>{estado === 'enviado' ? 'Venta enviada' : ocupado ? 'Enviando...' : 'Enviar venta'}</button></div>
    {productos.slice(0, 4).map((producto) => <button key={producto.id} className="btn btn-sm btn-link text-start px-0 me-3" disabled={ocupado} onClick={() => agregar(producto)}>+ {producto.nombre}</button>)}
  </div></section>
}

export default Cart
