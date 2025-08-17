const k = (name)=>`cruje.${name}`;
export function load(name, fallback){ try{ const r = localStorage.getItem(k(name)); return r? JSON.parse(r): fallback } catch{ return fallback } }
export function save(name, value){ try{ localStorage.setItem(k(name), JSON.stringify(value)); } catch{} }
