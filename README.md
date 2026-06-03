# 🏆 Quiniela Mundialera 2026

Plataforma social de predicciones del Mundial 2026 (USA · Canadá · México). No es casino, no es apuestas — es **fantasy fútbol entre amigos** con ranking en vivo, sistema de puntos y premios para el podio.

![status](https://img.shields.io/badge/status-MVP_listo_para_producción-39FF14)
![stack](https://img.shields.io/badge/stack-Next.js_15_·_Supabase_·_Stripe-FFD93D)

---

## ✨ Features incluidas

- **Landing page premium** con hero animado, sistema de puntos, leaderboard demo, premios y CTA final
- **Autenticación** con Google OAuth + Email/Password (Supabase Auth)
- **Inscripción con Stripe Checkout** + webhook que marca al usuario como `paid` automáticamente
- **Dashboard** con stats, evolución de puntos (Recharts), próximos partidos y top jugadores
- **Predicciones** con bloqueo automático 5 min antes del partido (DB trigger)
- **Ranking en vivo** con podio + tabla completa
- **Ligas privadas (grupos cerrados)** con código de invitación, ranking y pozo propios por grupo — predices una vez y compites en todas tus ligas
- **Panel admin** para crear partidos, editar resultados y aprobar pagos
- **Cálculo automático de puntos** (función SQL) cuando un partido pasa a `finished`
- **Bonus por rachas** (3 seguidos = +5, 5 seguidos = +10)
- **Multiplicador x2** para semifinales y final
- **RLS** completo en Supabase
- **Dark theme** con glassmorphism, animaciones Framer Motion y diseño mobile-first

---

## 🚀 Quick Start

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar Supabase

1. Crea un proyecto en [supabase.com](https://supabase.com)
2. Ve a **Project Settings → API** y copia:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public key` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role secret` → `SUPABASE_SERVICE_ROLE_KEY`
3. Ve a **SQL Editor** y ejecuta en orden:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/003_private_leagues.sql` (ligas privadas / grupos cerrados)
   - `supabase/migrations/004_seed_calendar_2026.sql` (calendario oficial: 104 partidos reales)

   > Nota: la migración `002_seed_world_cup_2026.sql` es solo un seed de **demo** con pocos partidos. **Si ejecutas la 004 NO ejecutes la 002** — la 004 carga el calendario real completo y reemplaza cualquier partido demo. Verifica los equipos/grupos contra fifa.com antes del go-live y ajústalos desde el panel admin si fuera necesario.

### 3. Configurar Google OAuth (opcional)

En Supabase Dashboard:
1. **Authentication → Providers → Google** → activar
2. Configura `Client ID` y `Client Secret` de Google Cloud Console
3. Authorized redirect URI: `https://<tu-proyecto>.supabase.co/auth/v1/callback`

### 4. Configurar Stripe

1. Crea cuenta en [stripe.com](https://stripe.com) (modo Test)
2. Ve a **Developers → API keys** y copia:
   - `Publishable key` → `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - `Secret key` → `STRIPE_SECRET_KEY`
3. Crea un webhook en **Developers → Webhooks** apuntando a:
   - URL: `https://tu-dominio.com/api/webhooks/stripe`
   - Eventos: `checkout.session.completed`, `checkout.session.expired`, `payment_intent.payment_failed`
4. Copia el **Signing secret** → `STRIPE_WEBHOOK_SECRET`

Para desarrollo local, usa el Stripe CLI:
```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

### 5. Variables de entorno

```bash
cp .env.example .env.local
```

Edita `.env.local` con tus credenciales reales.

### 6. Hacerte admin

Después de tu primer registro, marca tu usuario como admin desde el SQL Editor de Supabase:

```sql
update public.users set is_admin = true, paid = true
where email = 'tu-email@gmail.com';
```

### 7. Arrancar

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) 🎉

---

## 📐 Sistema de puntos

| Evento | Puntos |
|--------|--------|
| Resultado exacto (ej: 2-1 acertado tal cual) | **10** |
| Ganador correcto | **5** |
| Empate correcto | **5** |
| Goles exactos de un equipo (acumulable) | **+2** por equipo |
| Racha de 3 partidos | **+5** bonus |
| Racha de 5 partidos | **+10** bonus |
| Semifinal / Final | **×2** sobre el total |

Las predicciones se **cierran automáticamente 5 minutos antes** del partido (DB trigger).
Los puntos se **recalculan automáticamente** al marcar un partido como `finished` desde el panel admin.

---

## 🗂️ Estructura del proyecto

```
.
├── app/
│   ├── (app)/                  # Área autenticada
│   │   ├── dashboard/          # Dashboard principal
│   │   ├── predicciones/       # Lista de partidos para predecir
│   │   ├── ranking/            # Leaderboard completo + podio
│   │   ├── cuenta/             # Perfil del usuario
│   │   └── admin/              # Panel administrativo
│   ├── api/
│   │   ├── checkout/           # Stripe checkout session
│   │   └── webhooks/stripe/    # Webhook handler
│   ├── auth/                   # Callbacks de Supabase Auth
│   ├── login/                  # Inicio de sesión
│   ├── registro/               # Registro
│   ├── pago/                   # Pantalla de inscripción
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Landing page
│   └── globals.css             # Estilos globales
├── components/
│   ├── ui/                     # Componentes base (Button, Card, etc)
│   ├── landing/                # Secciones de la landing
│   ├── auth/                   # Formularios login/registro
│   ├── app/                    # Navbar y nav móvil
│   ├── dashboard/              # Gráficos del dashboard
│   ├── predictions/            # Cards de predicción
│   ├── admin/                  # Forms del panel admin
│   └── payment/                # Botón de pago Stripe
├── lib/
│   ├── supabase/               # Clientes Supabase (browser + server)
│   ├── stripe.ts               # Cliente Stripe
│   ├── types.ts                # Tipos TypeScript
│   └── utils.ts                # Helpers
├── supabase/
│   └── migrations/             # SQL migrations
├── middleware.ts               # Auth middleware
└── tailwind.config.ts          # Tema deportivo dark
```

---

## 🚢 Deploy en Vercel

1. Sube el repo a GitHub
2. Importa el proyecto en [vercel.com](https://vercel.com)
3. Configura las mismas variables de entorno de `.env.local`
4. Deploy 🚀
5. Actualiza el webhook de Stripe con tu URL de producción
6. Actualiza el redirect URL de Google OAuth en Supabase

---

## 🎨 Diseño

- **Tema**: dark elegante deportivo (estilo ESPN/FIFA/Fantasy League)
- **Colores principales**: negro, azul oscuro (`#0A1428`), dorado (`#FFD93D`), verde neón (`#39FF14`)
- **Tipografías**: Inter (sans) + Bebas Neue (display)
- **Animaciones**: Framer Motion con easings deportivos
- **Mobile first**: nav inferior fijo en mobile, sticky top en desktop

---

## 🔒 Seguridad

- **RLS habilitado** en todas las tablas
- Predicciones solo escribibles por el dueño y solo si ya pagó
- Partidos solo editables por admins
- Webhook de Stripe verifica firma
- Service role key **nunca** expuesto al cliente
- Predicciones **bloqueadas a nivel DB** 5 min antes del partido (no se puede saltar desde el cliente)

---

## 📝 TODO / Ideas para v2

- [ ] Email notifications antes de partidos
- [ ] Ligas privadas (sub-grupos)
- [ ] Sistema de comentarios por partido
- [ ] Stats avanzadas con heatmaps
- [ ] Predicción de campeón / goleador
- [ ] Sincronización automática con API oficial FIFA
- [ ] PWA / app móvil nativa

---

## 📄 Notas legales

Esta es una **competencia social entre amigos** basada en predicciones deportivas. No es una plataforma de apuestas ni promueve juegos de azar. Las inscripciones se reparten al final del torneo entre los ganadores del podio (55% / 30% / 15%, total 90% del pozo) — el 10% restante cubre costos tecnológicos.

Verifica las leyes locales sobre concursos antes de operar.

---

Hecho con ⚽ y mucho café para fanáticos del fútbol.
