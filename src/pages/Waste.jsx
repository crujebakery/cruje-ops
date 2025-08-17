import React, {useMemo, useState} from 'react'
import {load, save} from '../storage'
import {money, uid} from '../utils'
export default function Waste(){
  const [items] = useState(load('items',[]))
  const [rows, setRows] = useState(load('waste',[]))
  const [form, setForm] = useState({sku:'', qty:0, motivo:'', destino:'Syrup de despuntes'})
  function add(){
    const it = items.find(i=>i.sku===form.sku); if(!it) return alert('Elige un SKU válido')
    const costo = (it.costo||0) * (form.qty||0)
    const nuevo = { id: uid(), fecha: new Date().toISOString(), sku: it.sku, nombre: it.nombre, qty: Number(form.qty)||0, costoUnit: it.costo||0, costoTotal: costo, motivo: form.motivo, destino: form.destino }
    const next = [nuevo, ...rows]; setRows(next); save('waste', next)
    setForm({sku:'', qty:0, motivo:'', destino:'Syrup de despuntes'})
  }
  const total = useMemo(()=> rows.reduce((s,r)=>s+r.costoTotal,0), [rows])
  return (<div className="card"><h1>Mermas & Zero Waste</h1>
    <div className="row">
      <div className="col-4"><label>SKU</label><select value={form.sku} onChange={e=>setForm({...form, sku:e.target.value})}>
        <option value="">Selecciona…</option>{items.map(i=><option key={i.id} value={i.sku}>{i.nombre} · {i.sku}</option>)}
      </select></div>
      <div className="col-2"><label>Cantidad</label><input type="number" value={form.qty} onChange={e=>setForm({...form, qty:Number(e.target.value)||0})}/></div>
      <div className="col-3"><label>Motivo</label><input value={form.motivo} onChange={e=>setForm({...form, motivo:e.target.value})} placeholder="despuntes / error / vencido"/></div>
      <div className="col-3"><label>Destino</label><select value={form.destino} onChange={e=>setForm({...form, destino:e.target.value})}>
        <option>Syrup de despuntes</option><option>Crumbs para praliné</option><option>Staff meal</option><option>Desecho</option>
      </select></div>
    </div>
    <div className="right" style={{margin:'10px 0'}}><button className="primary" onClick={add}>Registrar merma</button><div className="pill">Costo acumulado: {money(total)}</div></div>
    <div className="card" style={{overflowX:'auto'}}><table>
      <thead><tr><th>Fecha</th><th>SKU</th><th>Producto</th><th>Cant.</th><th>Costo unit.</th><th>Costo total</th><th>Motivo</th><th>Destino</th></tr></thead>
      <tbody>{rows.map(r=>(<tr key={r.id}><td>{new Date(r.fecha).toLocaleString('es-CL')}</td><td>{r.sku}</td><td>{r.nombre}</td><td>{r.qty}</td><td>{money(r.costoUnit)}</td><td>{money(r.costoTotal)}</td><td>{r.motivo}</td><td>{r.destino}</td></tr>))}</tbody>
    </table></div></div>)}
