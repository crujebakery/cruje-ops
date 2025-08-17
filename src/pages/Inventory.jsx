import React, {useMemo, useState} from 'react'
import {load, save} from '../storage'
import {seedItems} from '../seed'
import {money, uid} from '../utils'
export default function Inventory(){
  const [items, setItems] = useState(load('items', seedItems))
  const [filter, setFilter] = useState('')
  const view = useMemo(()=> items.filter(i => (i.nombre+i.sku).toLowerCase().includes(filter.toLowerCase())), [items,filter])
  const total = useMemo(()=> items.reduce((s,i)=> s + (i.onhand||0)*(i.costo||0), 0), [items])
  const update = (id, key, val) => { const next = items.map(i => i.id===id ? {...i, [key]: val}: i); setItems(next); save('items', next) }
  const add = ()=>{ const n = {id:uid(), sku:'', nombre:'Nuevo', unidad:'un', pack:1, costo:0, supplier:'', par:{lun:0,mar:0,mie:0,jue:0,vie:0,sab:0,dom:0}, safety:0, merma:0, onhand:0}; const next = [n, ...items]; setItems(next); save('items',next) }
  const remove = (id)=>{ const next = items.filter(i=>i.id!==id); setItems(next); save('items',next) }
  return (<div className="card"><h1>Inventario</h1>
    <div className="row"><div className="col-6"><label>Filtro</label><input value={filter} onChange={e=>setFilter(e.target.value)} placeholder="Buscar nombre o SKU"/></div>
    <div className="col-6 right" style={{alignItems:'end'}}><button onClick={add}>+ Añadir ítem</button><div className="pill">Valorizado: {money(total)}</div></div></div>
    <div className="card" style={{overflowX:'auto'}}><table><thead><tr><th>SKU</th><th>Nombre</th><th>Unidad</th><th>Pack</th><th>Proveedor</th><th>Costo</th><th>Stock</th><th></th></tr></thead>
    <tbody>{view.map(i=>(<tr key={i.id}>
      <td><input value={i.sku} onChange={e=>update(i.id,'sku',e.target.value)} /></td>
      <td><input value={i.nombre} onChange={e=>update(i.id,'nombre',e.target.value)} /></td>
      <td><input value={i.unidad} onChange={e=>update(i.id,'unidad',e.target.value)} /></td>
      <td><input type="number" value={i.pack||1} onChange={e=>update(i.id,'pack',Number(e.target.value)||1)} /></td>
      <td><input value={i.supplier||''} onChange={e=>update(i.id,'supplier',e.target.value)} /></td>
      <td><input type="number" value={i.costo||0} onChange={e=>update(i.id,'costo',Number(e.target.value)||0)} /></td>
      <td><input type="number" value={i.onhand||0} onChange={e=>update(i.id,'onhand',Number(e.target.value)||0)} /></td>
      <td><button className="ghost" onClick={()=>remove(i.id)}>Eliminar</button></td>
    </tr>))}</tbody></table></div></div>)}
