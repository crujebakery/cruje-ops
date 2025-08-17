import React from 'react'
import {load} from '../storage'
import {money} from '../utils'
export default function Dashboard(){
  const items = load('items',[])
  const orders = load('orders',[])
  const waste = load('waste',[])
  const costoInventario = items.reduce((s,i)=>s + (i.onhand||0) * (i.costo||0), 0)
  const costoMermas = waste.reduce((s,w)=> s + (w.costoTotal||0), 0)
  return (<div>
    <div className="card"><h1>Dashboard</h1><h2>Resumen operativo</h2>
      <div className="row">
        <div className="col-4 card"><h2>Inventario valorizado</h2><div style={{fontSize:28}}>{money(costoInventario)}</div><div className="muted">Costo × stock</div></div>
        <div className="col-4 card"><h2>Órdenes generadas</h2><div style={{fontSize:28}}>{orders.length}</div><div className="muted">Agrupadas por proveedor</div></div>
        <div className="col-4 card"><h2>Mermas reportadas</h2><div style={{fontSize:28}}>{money(costoMermas)}</div><div className="muted">Acumulado</div></div>
      </div>
    </div>
    <div className="card"><h2>Cómo usar</h2><ol>
      <li>Ve a <strong>Inventario</strong> para contar stock y editar costos.</li>
      <li>Ajusta niveles <strong>PAR</strong> por día.</li>
      <li>Genera sugerencias en <strong>Órdenes</strong> y envíalas por proveedor.</li>
      <li>Planifica producción desde <strong>Producción</strong>.</li>
      <li>Registra mermas en <strong>Mermas & Zero Waste</strong>.</li>
    </ol></div></div>)}
