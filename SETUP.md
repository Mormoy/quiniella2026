# 🏁 Setup paso a paso — Quiniela Mundialera

Esta guía te lleva de cero a producción en ~30 minutos.

## Pre-requisitos

- Node.js 20+ y npm
- Cuenta de [Supabase](https://supabase.com) (gratis)
- Cuenta de [Stripe](https://stripe.com) (modo Test es gratis)
- Cuenta de [Vercel](https://vercel.com) para deploy (gratis)
- Opcional: cuenta de [Google Cloud](https://console.cloud.google.com) para OAuth

---

## 1️⃣ Setup local

```bash
# Instalar deps
npm install

# Copiar env
cp .env.example .env.local
```

---

## 2️⃣ Supabase

### Crear proyecto

1. Entra a [supabase.com/dashboard](https://supabase.com/dashboard)
2. New project → región más cercana → contraseña fuerte
3. Espera ~2 minutos a que termine de aprovisionar

### Copiar credenciales

Settings → API:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOi...   # ⚠️ secreto
```

### Ejecutar migraciones

SQL Editor → New query → pega y ejecuta:

1. **Primero**: contenido completo de `supabase/migrations/001_initial_schema.sql`
2. **Después**: contenido de `supabase/migrations/002_seed_world_cup_2026.sql` (opcional — datos de muestra)

### Habilitar Google OAuth (opcional)

Authentication → Providers → Google → Enable.
Sigue la guía de Supabase para crear OAuth client en Google Cloud Console.

---

## 3️⃣ Stripe

### Crear cuenta y obtener keys

1. [dashboard.stripe.com](https://dashboard.stripe.com) → crear cuenta
2. Deja el toggle en **Test mode**
3. Developers → API keys:

```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...   # ⚠️ secreto
```

### Configurar webhook (para desarrollo local)

Instala Stripe CLI:
```bash
# macOS
brew install stripe/stripe-cli/stripe

# Windows (Scoop)
scoop install stripe

# Login
stripe login

# Forward webhooks a localhost
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

Copia el `whsec_...` que aparece:
```env
STRIPE_WEBHOOK_SECRET=whsec_...
```

### Tarjetas de prueba

- Éxito: `4242 4242 4242 4242`
- Fallida: `4000 0000 0000 0002`
- Cualquier fecha futura, cualquier CVV.

---

## 4️⃣ Arranca

```bash
npm run dev
```

Abre http://localhost:3000

---

## 5️⃣ Hacerte admin

Después de registrar tu cuenta, SQL Editor → ejecuta:

```sql
update public.users
set is_admin = true, paid = true
where email = 'tu-email@gmail.com';
```

Recarga la app y verás el botón **Admin** en el navbar.

---

## 6️⃣ Probar el flujo completo

1. **Landing** → http://localhost:3000
2. **Registro** → crea un segundo usuario (incógnito) con otro email
3. **Pago** → te lleva a Stripe Checkout, usa `4242 4242 4242 4242`
4. **Dashboard** → ya estás dentro de la liga
5. **Predicciones** → predice un par de partidos
6. **Admin → Partidos** → edita un partido, ponle resultado y marca status `finished`
7. **Ranking** → verás los puntos calculados automáticamente

---

## 7️⃣ Deploy a producción

### Vercel

```bash
# Sube a GitHub
git init
git add .
git commit -m "feat: quiniela mundialera mvp"
git remote add origin https://github.com/tu-usuario/quiniela-mundialera.git
git push -u origin main
```

1. [vercel.com/new](https://vercel.com/new) → importa el repo
2. **Environment Variables** → copia todas las de `.env.local`
3. **Deploy**

### Después del deploy

1. **Stripe Dashboard** → Developers → Webhooks → Add endpoint:
   - URL: `https://tu-app.vercel.app/api/webhooks/stripe`
   - Events: `checkout.session.completed`, `checkout.session.expired`, `payment_intent.payment_failed`
   - Copia el nuevo `whsec_` y actualízalo en Vercel

2. **Supabase** → Authentication → URL Configuration:
   - Site URL: `https://tu-app.vercel.app`
   - Redirect URLs: añade `https://tu-app.vercel.app/auth/callback`

3. **Google OAuth** (si lo usas) → Google Cloud Console → añade el redirect de producción.

4. Actualiza `NEXT_PUBLIC_APP_URL` en Vercel con tu dominio real.

---

## 🆘 Troubleshooting

### "Predicciones cerradas" al guardar
El trigger SQL bloquea las predicciones 5 min antes del partido. Verifica que la fecha del partido sea futura.

### Stripe webhook no llega
- En local, asegúrate que `stripe listen` esté corriendo
- En producción, revisa Stripe Dashboard → Webhooks → Logs

### No me puedo loguear con Google
Verifica que el redirect URL en Supabase y en Google Cloud Console sean idénticos.

### Los puntos no se calculan
- El status del partido debe ser `finished` Y tener `local_score` y `away_score`
- Si ya estaba finished y editaste el score, usa el botón "Recalcular puntos" del admin

---

¡Suerte con la liga! 🏆⚽
