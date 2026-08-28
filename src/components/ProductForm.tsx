import { useState } from 'react'
import type { Categoria, Producto } from '../types/tienda'

interface Props { productoInicial: Producto; onGuardar: (producto: Producto) => void; onAgregar: (producto: Producto) => void }
const categorias: Categoria[] = ['abarrotes', 'aseo', 'bebidas']

function ProductForm({ productoInicial, onGuardar, onAgregar }: Props) {
  const [producto, setProducto] = useState<Producto>(productoInicial)
  const hayCambios = JSON.stringify(producto) !== JSON.stringify(productoInicial)
  const manejarCambio = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setProducto((anterior) => name === 'proveedorNombre'
      ? { ...anterior, proveedor: { ...anterior.proveedor, nombre: value } }
      : { ...anterior, [name]: name === 'precio' || name === 'stock' ? Number(value) : value })
  }
  const manejarContacto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setProducto((anterior) => ({ ...anterior, proveedor: { ...anterior.proveedor, contacto: { ...anterior.proveedor.contacto, [name]: value } } }))
  }
  const descartar = () => setProducto(productoInicial)
  const campo = (etiqueta: string, name: string, value: string | number, type = 'text', onChange: React.ChangeEventHandler<HTMLInputElement> = manejarCambio) => <div className="col-md-6"><label className="form-label">{etiqueta}</label><input className="form-control" type={type} name={name} value={value} onChange={onChange} /></div>

  return <div>
    <div className="row g-3">
      {campo('Nombre', 'nombre', producto.nombre)}
      {campo('Precio', 'precio', producto.precio, 'number')}
      {campo('Stock', 'stock', producto.stock, 'number')}
      <div className="col-md-6"><label className="form-label">Categoría</label><select className="form-select" name="categoria" value={producto.categoria} onChange={manejarCambio}>{categorias.map((categoria) => <option key={categoria} value={categoria}>{categoria}</option>)}</select></div>
      {campo('Proveedor', 'proveedorNombre', producto.proveedor.nombre)}
      {campo('Teléfono', 'telefono', producto.proveedor.contacto.telefono, 'text', manejarContacto)}
      {campo('Ciudad', 'ciudad', producto.proveedor.contacto.ciudad, 'text', manejarContacto)}
    </div>
    <div className="d-flex flex-wrap gap-2 mt-3">
      <button className="btn btn-primary" disabled={!hayCambios} onClick={() => onGuardar(producto)}>Guardar</button>
      <button className="btn btn-outline-secondary" disabled={!hayCambios} onClick={descartar}>Descartar cambios</button>
      <button className="btn btn-success ms-auto" onClick={() => onAgregar(producto)}>Agregar a la venta</button>
    </div>
    <pre className="bg-light rounded p-3 mt-3 small overflow-auto">{JSON.stringify(producto, null, 2)}</pre>
  </div>
}

export default ProductForm
