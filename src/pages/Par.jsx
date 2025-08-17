import React, {useMemo, useState} from 'react'
import {load, save} from '../storage'
const DAYS = ['lun','mar','mie','jue','vie','sab','dom']
export default function PAR(){
  const [items, setItems] = useState(load('items', []))
  const [f,setF]=useState('')
  const view = useMemo(()=> items.filter(i => (i.nombre+i.sku).toLowerCase().includes(f.toLowerCase())), [items,f])
  const updatePar = (id, day, val)=>{ const next = items.map(i => i.id===id ? {...i, par:{...i.par, [day]: val}} : i); setItems(next); save('items', next) }
  const updateSafety = (id, val)=>{ const next = items.map(i => i.id===id ? {...i, safety: val} : i); setItems(next); save('items', next) }
  return (<div className="card"><h1>PAR por día</h1><div className="row"><div className="col-6"><label>Filtro</label><input value={f} onChange={e=>setF(e.target.value)} placeholder="Nombre o SKU" /></div></div>
  <div className="card" style={{overflowX:'auto'}}><table><thead><tr><th>SKU</th><th>Producto</th>{DAYS.map(d=><th key={d}>{d.toUpperCase()}</th>)}<th>Safety</th></tr></thead>
  <tbody>{view.map(i=>(<tr key={i.id}><td>{i.sku}</td><td>{i.nombre}</td>{DAYS.map(d => <td key={d}><input type="number" value={(i.par?.[d]??0)} onChange={e=>updatePar(i.id,d,Number(e.target.value)||0)} /></td>)}<td><input type="number" value={i.safety||0} onChange={e=>updateSafety(i.id, Number(e.target.value)||0)} /></td></tr>))}</tbody></table></div></div>)}
