import {uid} from './utils'
export const seedSuppliers = [
  {id: uid(), nombre:'Molinos Andes', email:'compras@molinosandes.cl', telefono:'+56 2 2345 6789', lead:2, moq:1},
  {id: uid(), nombre:'Lácteos del Sur', email:'ventas@lacteosdelsur.cl', telefono:'+56 2 2234 5566', lead:1, moq:1},
  {id: uid(), nombre:'Café Áureo', email:'pedidos@cafeaureo.cl', telefono:'+56 9 5555 9999', lead:3, moq:1}
]
export const seedItems = [
  {id:uid(), sku:'CRU-HAR-25', nombre:'Harina Alta Fuerza 25kg', unidad:'saco', pack:25, costo:39000, supplier:'Molinos Andes',
    par:{lun:2,mar:2,mie:2,jue:2,vie:3,sab:3,dom:2}, safety:1, merma:0.01},
  {id:uid(), sku:'CRU-MNT-1', nombre:'Mantequilla 1kg 84% MG', unidad:'kg', pack:1, costo:7800, supplier:'Lácteos del Sur',
    par:{lun:12,mar:12,mie:12,jue:12,vie:16,sab:18,dom:14}, safety:4, merma:0.02},
  {id:uid(), sku:'CRU-CAF-1', nombre:'Café en grano 1kg', unidad:'kg', pack:1, costo:22000, supplier:'Café Áureo',
    par:{lun:3,mar:3,mie:3,jue:3,vie:4,sab:4,dom:3}, safety:1, merma:0.0},
  {id:uid(), sku:'CRU-AZU-25', nombre:'Azúcar rubia 25kg', unidad:'saco', pack:25, costo:23000, supplier:'Molinos Andes',
    par:{lun:1,mar:1,mie:1,jue:1,vie:1,sab:1,dom:1}, safety:0, merma:0.0},
  {id:uid(), sku:'CRU-CHO-2.5', nombre:'Chocolate 70% 2.5kg', unidad:'caja', pack:2.5, costo:31500, supplier:'Café Áureo',
    par:{lun:2,mar:2,mie:2,jue:2,vie:3,sab:3,dom:2}, safety:1, merma:0.0}
]
export const seedRecipes = [
  { id:uid(), nombre:'Croissant clásico', unidad:'un', rendimiento:60,
    insumos:[
      {sku:'CRU-HAR-25', nombre:'Harina Alta Fuerza', qty:8, unidad:'kg'},
      {sku:'CRU-MNT-1', nombre:'Mantequilla 84%', qty:4.5, unidad:'kg'},
      {sku:'CRU-AZU-25', nombre:'Azúcar rubia', qty:0.35, unidad:'kg'}
    ]},
  { id:uid(), nombre:'Croissant chocolate', unidad:'un', rendimiento:50,
    insumos:[
      {sku:'CRU-HAR-25', nombre:'Harina Alta Fuerza', qty:7, unidad:'kg'},
      {sku:'CRU-MNT-1', nombre:'Mantequilla 84%', qty:4.2, unidad:'kg'},
      {sku:'CRU-CHO-2.5', nombre:'Chocolate 70%', qty:1.5, unidad:'kg'}
    ]}
]
export const seedForecast = { lun:120, mar:120, mie:120, jue:140, vie:200, sab:260, dom:180 }
