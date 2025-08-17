# Cruje Ops — Deploy en Vercel

## Pasos
1) Crea un repo en GitHub (vacío) llamado `cruje-ops`.
2) Sube TODO el contenido de esta carpeta (no el ZIP) al repo.
3) Entra a vercel.com → **New Project** → Importa tu repo `cruje-ops`.
4) Configuración:
   - Framework: **Vite** (Vercel lo detecta solo)
   - Build Command: `npm run build`
   - Output Directory: `dist`
5) Deploy. Tu app quedará pública (ej. `https://cruje-ops.vercel.app`).

> Enrutado SPA
Este proyecto usa `react-router-dom`. El archivo `vercel.json` ya incluye `rewrites` para que todas las rutas sirvan `index.html`.
