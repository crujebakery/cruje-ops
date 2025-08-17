
# Cruje Ops — Deploy en Vercel

## Requisitos
- Cuenta en GitHub (ya creada)
- Cuenta en Vercel

## Pasos
1. **Sube el código a GitHub** (nuevo repo vacío llamado `cruje-ops`):
   ```bash
   git init
   git add .
   git commit -m "Cruje Ops MVP"
   git branch -M main
   git remote add origin https://github.com/<tu-usuario>/cruje-ops.git
   git push -u origin main
   ```

2. **Conectar en Vercel**
   - Vercel → New Project → Import Git Repository → elige `cruje-ops`.
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Root Directory: (dejar vacío)
   - Deploy.

3. **Rutas (SPA)**
   - Ya incluimos `vercel.json` con:
     ```json
     { "rewrites": [{ "source": "/(.*)", "destination": "/" }] }
     ```
     Esto permite que `react-router-dom` funcione en producción.

4. **Probar**
   - Vercel dará una URL pública. Compártela con tu equipo.

## Edición en tiempo real
- Haz cambios y `git push` a `main`. Vercel hará auto-deploy.
- También puedes crear ramas y abrir Pull Requests.

## Notas
- La app guarda datos en LocalStorage (por equipo). Para multiusuario real, considera Supabase/Firebase en el siguiente paso.
