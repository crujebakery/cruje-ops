import React, {useMemo, useState} from 'react'
import {load, save} from '../storage'
import {money, uid} from '../utils'
const weekday = ['dom','lun','mar','mie','jue','vie','sab'][new Date().getDay()]
export default function Orders(){
  const [items] = useState(load('items',[]))
  const [orders, setOrders] = useState(load('orders',[]))
  const [today, setToday] = useState(weekday)
  const suggestions = useMemo(()=> items.map(i=>{
      const par = i.par?.[today] ?? 0
      const need = Math.max(0, par + (i.safety||0) - (i.onhand||0))
      const pack = i.pack || 1
      const orderPacks = Math.ceil(need / pack)
      const orderUnits = orderPacks*pack
      const subtotal = orderUnits * (i.costo || 0)
      return {...i, need, orderPacks, orderUnits, subtotal}
    }).filter(x=>x.orderUnits>0), [items, today])
  const bySupplier = useMemo(()=>{ const g = {}; for(const s of suggestions){ const k = s.supplier || 'Sin proveedor'; (g[k]=g[k]||[]).push(s) } return g },[suggestions])
  function crearOrden(proveedor){
    const lines = bySupplier[proveedor] || []
    const total = lines.reduce((s,l)=>s + l.subtotal, 0)
    const id = uid()
    const payload = {id, proveedor, fecha: new Date().toISOString(), items: lines.map(l=>({sku:l.sku, nombre:l.nombre, pack:l.pack, unidades:l.orderUnits, costo:l.costo, subtotal:l.subtotal})), total}
    const next = [payload, ...orders]; setOrders(next); save('orders', next)
    const texto = [`Pedido Cruje - ${new Date().toLocaleString('es-CL')}`,`Proveedor: ${proveedor}`,
      ...payload.items.map(it => `• ${it.nombre} (${it.sku}) x ${it.unidades} – ${money(it.subtotal)}`),`Total: ${money(total)}`].join('\n')
    navigator.clipboard?.writeText(texto).catch(()=>{}); alert('Orden generada y copiada al portapapeles.')
  }
  return (<div className="card"><h1>Órdenes de compra</h1>
    <div className="row"><div className="col-4"><label>Día de referencia (PAR)</label><select value={today} onChange={e=>setToday(e.target.value)}>
      <option value="lun">Lunes</option><option value="mar">Martes</option><option value="mie">Miércoles</option><option value="jue">Jueves</option><option value="vie">Viernes</option><option value="sab">Sábado</option><option value="dom">Domingo</option></select></div></div>
    {Object.entries(bySupplier).map(([prov, lines])=>{ const total = lines.reduce((s,l)=>s + l.subtotal,0); return (
      <div className="card" key={prov}><h2>{prov}</h2><table><thead><tr><th>SKU</th><th>Producto</th><th>Pack</th><th>On hand</th><th>PAR+día</th><th>Sugerido</th><th>Subtotal</th></tr></thead>
      <tbody>{lines.map(l=>(<tr key={l.id}><td>{l.sku}</td><td>{l.nombre}</td><td>{l.pack} {l.unidad}</td><td>{l.onhand||0}</td><td>{(l.par?.[today]||0)+(l.safety||0)}</td><td>{l.orderUnits}</td><td>{money(l.subtotal)}</td></tr>))}</tbody></table>
      <div className="right" style={{marginTop:10}}><div className="pill">Total: {money(total)}</div><button className="primary" onClick={()=>crearOrden(prov)}>Generar orden</button></div></div>
    )})}</div>)}
