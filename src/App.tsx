import { useEffect, useState } from 'react'
import Cart from './components/Cart'
import ProductForm from './components/ProductForm'
import ProductList from './components/ProductList'
import VentasCounter from './components/VentasCounter'
import { useProducts } from './hooks/useProducts'
import { useToggle } from './hooks/useToggle'
import type { ItemCarrito } from './types/tienda'
import './App.css'

function App() {
  const [busqueda, setBusqueda] = useState('')
  const [seleccionadoId, setSeleccionadoId] = useState<number | null>(null)
  const [items, setItems] = useState<ItemCarrito[]>([])
  const [mostrarCarrito, alternarCarrito] = useToggle(true)
  const { productos, cargando, error, actualizarProducto } = useProducts(busqueda)
  const seleccionado = productos.find((producto) => producto.id === seleccionadoId) ?? null
  const unidades = items.reduce((total, item) => total + item.cantidad, 0)

  useEffect(() => {
    document.title = unidades > 0 ? `(${unidades}) TiendaExpress` : 'TiendaExpress'
  }, [unidades])

  return <main className="container py-4">
    <header className="mb-4"><p className="eyebrow">OPERACIÓN DIARIA</p><h1>TiendaExpress</h1><p className="lead">Panel de ventas, inventario y atención en mostrador.</p></header>
    <div className="row g-3 mb-4"><div className="col-lg-7"><VentasCounter /></div><div className="col-lg-5 d-flex align-items-stretch"><div className="summary-panel w-100"><span className="eyebrow">VENTA ACTUAL</span><strong>{unidades} unidades</strong><span>Sincronizada con el título de la pestaña</span></div></div></div>
    <section className="toolbar mb-4"><label htmlFor="busqueda" className="form-label">Buscar productos</label><div className="input-group"><input id="busqueda" className="form-control" placeholder="Escribe el nombre del producto" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} disabled={cargando} /><button className="btn btn-outline-secondary" disabled={!busqueda} onClick={() => setBusqueda('')}>Limpiar</button></div></section>
    {cargando && <div className="alert alert-info">Cargando productos...</div>}
    {error && <div className="alert alert-danger d-flex justify-content-between align-items-center"><span>{error}</span><button className="btn btn-sm btn-danger" onClick={() => setBusqueda((valor) => `${valor} `)}>Reintentar</button></div>}
    <div className="row g-4"><section className="col-lg-5"><div className="section-heading"><span className="eyebrow">CATÁLOGO</span><h2>Productos disponibles</h2></div><ProductList productos={productos} seleccionadoId={seleccionadoId} onSeleccionar={setSeleccionadoId} deshabilitado={cargando} /></section><section className="col-lg-7"><div className="section-heading"><span className="eyebrow">DETALLE</span><h2>{seleccionado ? seleccionado.nombre : 'Selecciona un producto'}</h2></div>{seleccionado ? <ProductForm key={seleccionado.id} productoInicial={seleccionado} onGuardar={actualizarProducto} onAgregar={(producto) => setItems((anteriores) => { const existente = anteriores.find((item) => item.productoId === producto.id); return existente ? anteriores.map((item) => item.productoId === producto.id ? { ...item, cantidad: item.cantidad + 1, precio: producto.precio, nombre: producto.nombre } : item) : [...anteriores, { productoId: producto.id, nombre: producto.nombre, precio: producto.precio, cantidad: 1 }] })} /> : <div className="empty-state">Elige un producto de la lista para editarlo o agregarlo a la venta.</div>}</section></div>
    <section className="mt-5"><button className="btn btn-dark mb-3" onClick={alternarCarrito}>{mostrarCarrito ? 'Ocultar carrito' : 'Mostrar carrito'}</button>{mostrarCarrito && <Cart productos={productos} items={items} setItems={setItems} />}</section>
  </main>
}

export default App
