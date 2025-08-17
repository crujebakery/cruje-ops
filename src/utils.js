export const money = (n=0) => new Intl.NumberFormat('es-CL',{style:'currency',currency:'CLP',maximumFractionDigits:0}).format(n);
export const uid = () => (crypto?.randomUUID?.() || Math.random().toString(36).slice(2));
