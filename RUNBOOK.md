# 🏁 Runbook — 7 sesiones hasta el go-live (1 de junio 2026)

Guía paso a paso. Cada sesión es ~1 hora. Marca cada casilla al terminar.
Trabaja desde la carpeta del proyecto. Puedes pedirle cada paso a Claude Code.

> **Tip:** abre Claude Code en la carpeta del proyecto y dile, por ejemplo:
> *"Vamos con la Sesión 1 del RUNBOOK.md, guíame paso a paso."*

---

## 📋 Antes de empezar — ten a mano

- [ ] Cuenta de correo para registrarte en Supabase, Stripe y Vercel
- [ ] Decidir el monto de inscripción de la liga global (ej: $20 USD)
- [ ] Lista de 5–10 amigos para el beta (Sesión 7)

---

## 🟢 SESIÓN 1 — Lunes 25 May · Fundación técnica (~1.5h)

**Meta:** repo limpio, dependencias instaladas y base de datos creada.

### 1.1 Limpiar Git
- [ ] En GitHub: https://github.com/Mormoy/quiniella2026/settings/branches → default branch a `main`
- [ ] En la terminal: `git push origin --delete master`

### 1.2 Instalar y verificar
- [ ] `npm install`
- [ ] `npm run build` (debe terminar sin errores — ya validamos que el código compila)

### 1.3 Crear proyecto Supabase
- [ ] Entra a https://supabase.com/dashboard → **New project**
- [ ] Región: **East US** (cerca de Vercel). Guarda la contraseña de la BD.
- [ ] Espera ~2 min a que termine de aprovisionar

### 1.4 Ejecutar migraciones (SQL Editor → New query)
Ejecuta en este orden (copia y pega el contenido de cada archivo):
- [ ] `supabase/migrations/001_initial_schema.sql`
- [ ] `supabase/migrations/003_private_leagues.sql`
- [ ] `supabase/migrations/004_seed_calendar_2026.sql`
- [ ] ⚠️ NO ejecutes la `002` (es solo demo; la 004 ya trae el calendario real)
- [ ] Verifica en **Table Editor** que existan: users, matches (104 filas), predictions, payments, leagues, league_members

**✅ Fin Sesión 1:** repo limpio + BD lista con el Mundial cargado.

---

## 🟢 SESIÓN 2 — Martes 26 May · Conectar y correr local (~1h)

**Meta:** ver la app funcionando en tu computadora.

### 2.1 Variables de entorno
- [ ] `cp .env.example .env.local`
- [ ] En Supabase: **Project Settings → API** → copia a `.env.local`:
  - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
  - `anon public` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `service_role` → `SUPABASE_SERVICE_ROLE_KEY`
- [ ] Pon tu email en `ADMIN_EMAILS`
- [ ] Define `NEXT_PUBLIC_ENTRY_FEE_CENTS` (ej: `2000` = $20)

### 2.2 Levantar el servidor
- [ ] `npm run dev` → abre http://localhost:3000
- [ ] Verás la landing page

### 2.3 Crear tu cuenta y hacerte admin
- [ ] Regístrate en /registro con tu email
- [ ] En Supabase SQL Editor ejecuta:
  ```sql
  update public.users set is_admin = true, paid = true
  where email = 'TU_EMAIL_AQUI';
  ```
- [ ] Recarga la app → ya tienes el botón **Admin** y acceso al dashboard

**✅ Fin Sesión 2:** app corriendo en local, tú como admin.

---

## 🟢 SESIÓN 3 — Miércoles 27 May · Login Google + Pagos (~1.5h)

**Meta:** login con Google y pagos funcionando en modo test.

### 3.1 Google OAuth (opcional pero recomendado)
- [ ] Supabase → **Authentication → Providers → Google** → Enable
- [ ] En Google Cloud Console crea OAuth Client (sigue el enlace que da Supabase)
- [ ] Redirect URI: `https://<tu-proyecto>.supabase.co/auth/v1/callback`
- [ ] Pega Client ID y Secret en Supabase → prueba "Continuar con Google"

### 3.2 Stripe (modo Test)
- [ ] Crea cuenta en https://dashboard.stripe.com (deja **Test mode** activo)
- [ ] **Developers → API keys** → copia a `.env.local`:
  - `Publishable key` → `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
  - `Secret key` → `STRIPE_SECRET_KEY`

### 3.3 Webhook local
- [ ] Instala Stripe CLI (`brew install stripe/stripe-cli/stripe` o Scoop en Windows)
- [ ] `stripe login`
- [ ] `stripe listen --forward-to localhost:3000/api/webhooks/stripe`
- [ ] Copia el `whsec_...` que imprime → `STRIPE_WEBHOOK_SECRET` en `.env.local`
- [ ] Reinicia `npm run dev`

### 3.4 Probar pago
- [ ] Crea un segundo usuario (ventana incógnito)
- [ ] Ve a una liga o a /pago → paga con tarjeta `4242 4242 4242 4242` (fecha futura, CVV cualquiera)
- [ ] Verifica que el usuario queda como pagado

**✅ Fin Sesión 3:** auth completa + pagos funcionando.

---

## 🟡 SESIÓN 4 — Jueves 28 May · Datos reales y precio (~1h)

**Meta:** calendario verificado y precios definidos.

- [ ] En **Admin → Partidos**: revisa que estén los 104 partidos
- [ ] Verifica los grupos contra https://www.fifa.com (ajusta equipos si cambió algo)
- [ ] Ajusta fechas/sedes exactas si quieres precisión (opcional para MVP)
- [ ] Confirma el monto de inscripción de la liga global en `.env.local`
- [ ] Crea una liga privada de prueba ("Familia") y verifica el código de invitación
- [ ] Únete con otro usuario usando el código y prueba el pago de esa liga

**✅ Fin Sesión 4:** datos del Mundial verificados, ligas probadas.

---

## 🟣 SESIÓN 5 — Viernes 29 May · Deploy en Vercel (~1.5h)

**Meta:** la app en internet.

### 5.1 Deploy
- [ ] https://vercel.com/new → importa `Mormoy/quiniella2026`
- [ ] En **Environment Variables** pega TODAS las de `.env.local`
- [ ] Cambia `NEXT_PUBLIC_APP_URL` a tu URL de Vercel
- [ ] Deploy

### 5.2 Conectar producción
- [ ] **Supabase → Authentication → URL Configuration:**
  - Site URL: tu URL de Vercel
  - Redirect URLs: añade `https://tu-app.vercel.app/auth/callback`
- [ ] **Stripe → Developers → Webhooks → Add endpoint:**
  - URL: `https://tu-app.vercel.app/api/webhooks/stripe`
  - Eventos: `checkout.session.completed`, `checkout.session.expired`, `payment_intent.payment_failed`
  - Copia el nuevo `whsec_` → actualízalo en Vercel
- [ ] **Google OAuth:** añade el redirect de producción (si lo usas)
- [ ] Redeploy en Vercel para tomar las variables nuevas

**✅ Fin Sesión 5:** app pública en internet.

---

## 🟣 SESIÓN 6 — Sábado 30 May · QA en producción (~1h)

**Meta:** todo funciona en vivo y se ve bien en celular.

- [ ] Registro nuevo en producción (con Google y con email)
- [ ] Pago de inscripción con tarjeta real de prueba → confirma que marca pagado
- [ ] Crear una liga privada → compartir código → unirse con otro celular
- [ ] Hacer una predicción → verificar que se guarda
- [ ] En Admin: poner resultado a un partido → status `finished` → ver puntos calculados
- [ ] Revisar ranking global y ranking de la liga privada
- [ ] **Probar TODO en el celular** (la mayoría se inscribe desde el móvil)
- [ ] Anotar cualquier ajuste de diseño/copy

**✅ Fin Sesión 6:** plataforma verificada end-to-end.

---

## 🟣 SESIÓN 7 — Domingo 31 May · Soft launch + venta (~1h)

**Meta:** beta con amigos y kit de difusión listo.

- [ ] Invitar 5–10 amigos de confianza (usa los mensajes de `MARKETING.md`)
- [ ] Que se registren, se unan a una liga y prueben
- [ ] Recoger feedback (¿qué confundió? ¿qué faltó?)
- [ ] Corregir lo crítico
- [ ] Preparar el material de difusión para el lanzamiento (ya está en `MARKETING.md`)
- [ ] Dejar la liga global abierta y/o crear las ligas reales (Colegio, Venezuela, USA)

**✅ Fin Sesión 7:** listo para abrir al público.

---

## 🚀 1 DE JUNIO — GO-LIVE

- [ ] Cambiar Stripe a **modo Live** (keys de producción reales)
- [ ] Anunciar a todos los grupos con el kit de `MARKETING.md`
- [ ] Monitorear inscripciones desde **Admin → Pagos**
- [ ] Del 1 al 10 de junio: difundir y dar seguimiento
- [ ] 11 de junio: ¡arranca el Mundial! 🏆

---

## 🆘 Si algo falla

| Problema | Solución |
|----------|----------|
| "Predicciones cerradas" | El partido empieza en <5 min. Normal: el trigger bloquea. |
| Webhook no llega (local) | ¿Está corriendo `stripe listen`? |
| Webhook no llega (prod) | Revisa Stripe → Webhooks → Logs y que el `whsec_` coincida |
| No entra con Google | Redirect URL en Supabase y Google deben ser idénticos |
| Puntos no se calculan | El partido debe estar `finished` con ambos marcadores; usa "Recalcular puntos" |
| Error de build | `npm run build` muestra el detalle; pídeselo a Claude Code |
