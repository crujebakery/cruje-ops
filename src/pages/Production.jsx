import React, {useMemo, useState} from 'react'
import {load, save} from '../storage'
import {seedRecipes, seedForecast} from '../seed'
export default function Production(){
  const [recipes, setRecipes] = useState(load('recipes', seedRecipes))
  const [forecast, setForecast] = useState(load('forecast', seedForecast))
  const [dia, setDia] = useState('vie')
  const demanda = forecast[dia]||0
  const plan = useMemo(()=>{
    const clas = Math.round(demanda*0.7), cho = demanda - clas; const out = []
    const recClas = recipes.find(r=>r.nombre.startsWith('Croissant clásico'))
    const recCho = recipes.find(r=>r.nombre.startsWith('Croissant chocolate'))
    if(recClas){ out.push({rec: recClas, unidades: clas, batches: Math.max(1, Math.ceil(clas/(recClas.rendimiento||1)))}) }
    if(recCho){ out.push({rec: recCho, unidades: cho, batches: Math.max(1, Math.ceil(cho/(recCho.rendimiento||1)))}) }
    const tot = {}; for(const o of out){ for(const ins of o.rec.insumos){ const factor = (o.batches * ins.qty); tot[ins.sku] = (tot[ins.sku]||0) + factor } }
    return {out, tot}
  }, [recipes, demanda])
  function setDemanda(v){ const next={...forecast,[dia]:Number(v)||0}; setForecast(next); save('forecast',next) }
  return (<div className="card"><h1>Plan de producción</h1>
    <div className="row"><div className="col-3"><label>Día</label><select value={dia} onChange={e=>setDia(e.target.value)}>
      <option value="lun">Lunes</option><option value="mar">Martes</option><option value="mie">Miércoles</option><option value="jue">Jueves</option><option value="vie">Viernes</option><option value="sab">Sábado</option><option value="dom">Domingo</option></select></div>
      <div className="col-3"><label>Demanda total (unidades)</label><input type="number" value={demanda} onChange={e=>setDemanda(e.target.value)} /></div></div>
    <div className="card"><h2>Batches sugeridos</h2><table><thead><tr><th>Receta</th><th>Unidades</th><th>Rendimiento/batch</th><th>Batches</th></tr></thead>
      <tbody>{plan.out.map((o,i)=>(<tr key={i}><td>{o.rec.nombre}</td><td>{o.unidades}</td><td>{o.rec.rendimiento}</td><td>{o.batches}</td></tr>))}</tbody></table></div>
    <div className="card"><h2>Insumos totales</h2><table><thead><tr><th>SKU</th><th>Nombre</th><th>Cantidad total</th></tr></thead>
      <tbody>{Object.entries(plan.tot).map(([sku,qty])=>{ const r=recipes.find(rc=>rc.insumos.some(i=>i.sku===sku)); const ins = r?.insumos.find(i=>i.sku===sku); return (<tr key={sku}><td>{sku}</td><td>{ins?.nombre||''}</td><td>{qty.toFixed(2)} {ins?.unidad||''}</td></tr>) })}</tbody></table></div></div>)}
