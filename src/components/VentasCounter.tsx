import { useState } from 'react'

function VentasCounter() {
  const [ventas, setVentas] = useState(0)
  const [cajaAbierta, setCajaAbierta] = useState(true)
  const registrarCombo = () => {
    setVentas((anterior) => anterior + 1)
    setVentas((anterior) => anterior + 1)
    setVentas((anterior) => anterior + 1)
  }
  const anularUltima = () => setVentas((anterior) => Math.max(0, anterior - 1))
  const cerrarCaja = () => { setVentas(0); setCajaAbierta(false) }
  const reabrirCaja = () => { setVentas(0); setCajaAbierta(true) }

  return <section className="card h-100 border-0 shadow-sm">
    <div className="card-body">
      <div className="d-flex justify-content-between align-items-center">
        <h2 className="h5 mb-0">Ventas del día: {ventas}</h2>
        <span className={`badge ${cajaAbierta ? 'text-bg-success' : 'text-bg-secondary'}`}>{cajaAbierta ? 'Caja abierta' : 'Caja cerrada'}</span>
      </div>
      <div className="d-flex flex-wrap gap-2 mt-3">
        <button className="btn btn-primary" disabled={!cajaAbierta} onClick={() => setVentas((v) => v + 1)}>+1 venta</button>
        <button className="btn btn-outline-primary" disabled={!cajaAbierta} onClick={registrarCombo}>Combo (+3)</button>
        <button className="btn btn-outline-danger" disabled={!cajaAbierta} onClick={anularUltima}>Anular última</button>
        {cajaAbierta ? <button className="btn btn-dark" onClick={cerrarCaja}>Cerrar caja</button> : <button className="btn btn-success" onClick={reabrirCaja}>Reabrir caja</button>}
      </div>
    </div>
  </section>
}

export default VentasCounter
