import React, { useState } from 'react'
import { load, save } from '../storage'
import { seedItems, seedRecipes, seedSuppliers, seedForecast } from '../seed'

const DATASETS = [
  {key: 'items', nombre: 'Inventario (items)'},
  {key: 'suppliers', nombre: 'Proveedores'},
  {key: 'recipes', nombre: 'Recetas'},
  {key: 'forecast', nombre: 'Forecast'},
  {key: 'orders', nombre: 'Órdenes'},
  {key: 'waste', nombre: 'Mermas'}
]

export default function Settings(){
  const [ds, setDs] = useState('items')
  const [text, setText] = useState(() => JSON.stringify(load('items',[]), null, 2))

  function refresh(){
    setText(JSON.stringify(load(ds,[]), null, 2))
  }
  function exportar(){
    const blob = new Blob([text], {type:'application/json'})
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `cruje_${ds}.json`
    a.click()
  }
  function importar(){
    try{
      const parsed = JSON.parse(text)
      save(ds, parsed)
      alert('Datos importados y guardados en el navegador.')
    }catch(e){
      alert('JSON inválido. Revisa el formato.')
    }
  }
  function reset(){
    const seeds = { items: seedItems, suppliers: seedSuppliers, recipes: seedRecipes, forecast: seedForecast, orders: [], waste: [] }
    const val = seeds[ds] ?? []
    save(ds, val)
    setText(JSON.stringify(val, null, 2))
    alert('Restablecido a valores iniciales.')
  }

  function onChangeDs(key){
    setDs(key)
    setText(JSON.stringify(load(key,[]), null, 2))
  }

  return (
    <div className="card">
      <h1>Ajustes · Importar/Exportar</h1>
      <p className="muted">Edita datos sin tocar código. Todo se guarda en tu navegador (LocalStorage).</p>

      <div className="row">
        <div className="col-4">
          <label>Data set</label>
          <select value={ds} onChange={e=>onChangeDs(e.target.value)}>
            {DATASETS.map(d => <option key={d.key} value={d.key}>{d.nombre}</option>)}
          </select>
        </div>
        <div className="col-8" style={{display:'flex', gap:8, alignItems:'end', justifyContent:'flex-end'}}>
          <button className="ghost" onClick={refresh}>Actualizar</button>
          <button onClick={reset}>Restablecer</button>
          <button onClick={exportar} className="ghost">Exportar JSON</button>
          <button className="primary" onClick={importar}>Importar JSON</button>
        </div>
      </div>

      <div className="card">
        <label>Contenido JSON</label>
        <textarea rows={18} value={text} onChange={e=>setText(e.target.value)} spellCheck={false} />
      </div>

      <div className="card">
        <h2>Tips</h2>
        <ul>
          <li>Puedes copiar/pegar desde Excel a JSON usando una herramienta online si te acomoda.</li>
          <li>Los cambios aplican inmediatamente al volver a las páginas de Inventario/Órdenes/Producción.</li>
        </ul>
      </div>
    </div>
  )
}
