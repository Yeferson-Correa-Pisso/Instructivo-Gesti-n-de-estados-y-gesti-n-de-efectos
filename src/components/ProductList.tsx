import type { Producto } from '../types/tienda'

interface Props { productos: Producto[]; seleccionadoId: number | null; onSeleccionar: (id: number) => void; deshabilitado?: boolean }

function ProductList({ productos, seleccionadoId, onSeleccionar, deshabilitado = false }: Props) {
  return <div className="list-group">
    {productos.map((producto) => <button type="button" key={producto.id} disabled={deshabilitado} onClick={() => onSeleccionar(producto.id)} className={`list-group-item list-group-item-action ${producto.id === seleccionadoId ? 'active' : ''}`}>
      <span>{producto.nombre}</span><span className="small opacity-75">${producto.precio.toLocaleString('es-CO')} · stock {producto.stock}</span>
    </button>)}
    {productos.length === 0 && <p className="text-muted mb-0">No hay productos para esta búsqueda.</p>}
  </div>
}

export default ProductList
