import React, {useState} from 'react'
import {load, save} from '../storage'
import {seedSuppliers} from '../seed'
import {uid} from '../utils'
export default function Suppliers(){
  const [rows, setRows] = useState(load('suppliers', seedSuppliers))
  const update = (id,key,val)=>{ const next=rows.map(r=>r.id===id?{...r,[key]:val}:r); setRows(next); save('suppliers',next) }
  const add = ()=>{ const n={id:uid(), nombre:'Nuevo proveedor', email:'', telefono:'', lead:2, moq:1}; const next=[n,...rows]; setRows(next); save('suppliers',next) }
  const del = (id)=>{ const next=rows.filter(r=>r.id!==id); setRows(next); save('suppliers',next) }
  return (<div className="card"><h1>Proveedores</h1><div className="right" style={{margin:'10px 0'}}><button onClick={add}>+ Agregar</button></div>
    <div className="card" style={{overflowX:'auto'}}><table><thead><tr><th>Nombre</th><th>Email</th><th>Teléfono</th><th>Lead (días)</th><th>MOQ</th><th></th></tr></thead>
    <tbody>{rows.map(r=>(<tr key={r.id}><td><input value={r.nombre} onChange={e=>update(r.id,'nombre',e.target.value)} /></td>
      <td><input value={r.email} onChange={e=>update(r.id,'email',e.target.value)} /></td>
      <td><input value={r.telefono} onChange={e=>update(r.id,'telefono',e.target.value)} /></td>
      <td><input type="number" value={r.lead||0} onChange={e=>update(r.id,'lead',Number(e.target.value)||0)} /></td>
      <td><input type="number" value={r.moq||0} onChange={e=>update(r.id,'moq',Number(e.target.value)||0)} /></td>
      <td><button className="ghost" onClick={()=>del(r.id)}>Eliminar</button></td></tr>))}</tbody></table></div></div>)}
