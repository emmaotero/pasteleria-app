# 🍰 Sistema de Gestión de Pastelería - Next.js + Supabase

Versión Next.js de tu sistema de gestión para emprendimientos gastronómicos.

## ✨ Características

- ✅ Autenticación segura con Supabase
- ✅ Gestión de ingredientes con control de stock
- ✅ Registro de compras
- ✅ Catálogo de productos y recetas
- ✅ Gestión de pedidos (ventas, regalos, muestras)
- ✅ Dashboard con métricas en tiempo real
- ✅ Responsive design

## 🚀 Deploy en Vercel - Paso a Paso

### 1. Configurar Variables de Entorno

Primero necesitás tus credenciales de Supabase:

1. Copiá el archivo `.env.local.example` a `.env.local`:
```bash
cp .env.local.example .env.local
```

2. Editá `.env.local` y completá con tus credenciales de Supabase:
```
NEXT_PUBLIC_SUPABASE_URL=https://rqwuytrkwnmtzowkusil.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key_aqui
```

### 2. Instalar Dependencias

```bash
npm install
```

### 3. Probar Localmente

```bash
npm run dev
```

Abrí http://localhost:3000

### 4. Subir a GitHub

```bash
git init
git add .
git commit -m "Initial commit - Pastelería App"
git remote add origin https://github.com/TU-USUARIO/pasteleria-app.git
git branch -M main
git push -u origin main
```

### 5. Deploy en Vercel

1. Ve a [vercel.com](https://vercel.com)
2. Sign up / Log in con GitHub
3. Click "Add New Project"
4. Import tu repositorio
5. **IMPORTANTE:** Antes de hacer deploy, agregá las variables de entorno:
   - Click en "Environment Variables"
   - Agregá:
     - `NEXT_PUBLIC_SUPABASE_URL` = tu URL de Supabase
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = tu anon key de Supabase
6. Click "Deploy"
7. ¡Esperá 2-3 minutos y listo! 🎉

### 6. Actualizaciones Futuras

```bash
# Hacer cambios en el código
git add .
git commit -m "descripción de cambios"
git push
```

Vercel automáticamente desplegará la nueva versión.

## 📁 Estructura del Proyecto

```
pasteleria-app/
├── app/
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx            # Página de inicio (con login)
│   └── globals.css         # Estilos globales
├── components/
│   ├── LoginForm.tsx       # Formulario de login/registro
│   ├── Dashboard.tsx       # Dashboard principal
│   ├── Ingredientes.tsx    # Gestión de ingredientes
│   ├── Compras.tsx         # Gestión de compras
│   ├── Productos.tsx       # Productos y recetas
│   ├── Pedidos.tsx         # Gestión de pedidos
│   └── Reportes.tsx        # Estadísticas
├── lib/
│   └── supabase.ts         # Cliente de Supabase
├── package.json
├── tsconfig.json
└── README.md
```

## 🔧 Tecnologías

- **Framework**: Next.js 15.2
- **Lenguaje**: TypeScript
- **Base de Datos**: Supabase (PostgreSQL)
- **Autenticación**: Supabase Auth
- **Estilos**: Tailwind CSS
- **Hosting**: Vercel

## 📝 Notas Importantes

### Estado Actual

Esta es una **versión base funcional** que incluye:

✅ **Completo:**
- Sistema de login/registro
- Dashboard con métricas
- Gestión completa de ingredientes

⚠️ **Simplificado (para que expandas):**
- Compras
- Productos y recetas
- Pedidos
- Reportes

### Cómo Expandir

Cada componente simplificado (Compras, Productos, Pedidos, Reportes) sigue el mismo patrón que `Ingredientes.tsx`:

1. Definir interfaz de TypeScript
2. Estados con `useState`
3. Cargar datos con `useEffect`
4. Formulario para crear/editar
5. Tabla para listar
6. Botones de acción

**Ejemplo:** Para expandir Compras, copiá el patrón de Ingredientes y adaptalo a la tabla `compras` de Supabase.

## 🎨 Personalización

### Cambiar Colores

Editá `tailwind.config.ts`:

```typescript
colors: {
  primary: "#TU-COLOR-AQUI",
  secondary: "#OTRO-COLOR",
}
```

### Agregar Funcionalidades

1. Creá un nuevo componente en `/components`
2. Agregalo al Dashboard en el array de tabs
3. Implementá la lógica de Supabase

## 🐛 Troubleshooting

### Error: "Invalid API key"
→ Verificá que las variables de entorno en `.env.local` sean correctas

### Error en Vercel: "Environment variable not found"
→ Agregá las variables de entorno en el dashboard de Vercel (Settings → Environment Variables)

### La app no se conecta a Supabase
→ Verificá que tu proyecto de Supabase esté activo y las URLs sean correctas

### Cambios no se reflejan en Vercel
→ Hacé `git push` - Vercel despliega automáticamente cuando detecta cambios en GitHub

## 🔐 Seguridad

- ✅ Las contraseñas se hashean automáticamente con Supabase Auth
- ✅ Row Level Security activado en Supabase
- ✅ Cada usuario solo ve sus propios datos
- ✅ HTTPS automático en Vercel

## 📚 Recursos

- [Documentación Next.js](https://nextjs.org/docs)
- [Documentación Supabase](https://supabase.com/docs)
- [Documentación Vercel](https://vercel.com/docs)
- [Guía de Tailwind CSS](https://tailwindcss.com/docs)

## 🆘 Soporte

Si tenés problemas:

1. Revisá los logs en Vercel Dashboard
2. Verificá la consola del navegador (F12)
3. Consultá la documentación de Supabase para temas de BD

## 📈 Próximos Pasos

1. ✅ Expandir componentes simplificados
2. ✅ Agregar gráficos con Chart.js o Recharts
3. ✅ Implementar exportación a Excel/PDF
4. ✅ Agregar notificaciones de stock bajo
5. ✅ Panel de administrador separado

---

**Desarrollado con ❤️ para emprendimientos gastronómicos**

🍰 ¡Buena suerte con tu negocio!
