import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import Dashboard from './pages/Dashboard.jsx'
import Inventory from './pages/Inventory.jsx'
import PAR from './pages/Par.jsx'
import Orders from './pages/Orders.jsx'
import Production from './pages/Production.jsx'
import Waste from './pages/Waste.jsx'
import Suppliers from './pages/Suppliers.jsx'
import Settings from './pages/Settings.jsx'

function AppShell(){
  return (
    <div className="wrap">
      <aside className="side">
        <div className="brand">🍞 Cruje Ops</div>
        <nav className="nav">
          <NavLink to="/">Dashboard</NavLink>
          <NavLink to="/inventario">Inventario</NavLink>
          <NavLink to="/par">PAR</NavLink>
          <NavLink to="/ordenes">Órdenes</NavLink>
          <NavLink to="/produccion">Producción</NavLink>
          <NavLink to="/mermas">Mermas & Zero Waste</NavLink>
          <NavLink to="/proveedores">Proveedores</NavLink>
          <NavLink to="/ajustes">Ajustes</NavLink>
        </nav>
      </aside>
      <main className="main">
        <Routes>
          <Route index element={<Dashboard/>}/>
          <Route path="/inventario" element={<Inventory/>}/>
          <Route path="/par" element={<PAR/>}/>
          <Route path="/ordenes" element={<Orders/>}/>
          <Route path="/produccion" element={<Production/>}/>
          <Route path="/mermas" element={<Waste/>}/>
          <Route path="/proveedores" element={<Suppliers/>}/>
          <Route path="/ajustes" element={<Settings/>}/>
        </Routes>
      </main>
    </div>
  )
}
createRoot(document.getElementById('root')).render(<BrowserRouter><AppShell/></BrowserRouter>)
