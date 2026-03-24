# PRODESAL Frontend

Frontend Vue 3 + Vite para PRODESAL. Esta aplicación se conecta al backend en `https://prodesal-backend.onrender.com`.

## 🚀 Instalación y Desarrollo Local

### Requisitos previos
- Node.js 16+ 
- npm o yarn

### Pasos de instalación
```bash
# 1. Clonar el proyecto
git clone <repository-url>
cd frontend

# 2. Instalar dependencias
npm install

# 3. Crear archivo .env.local (se proporciona .env.example como referencia)
cp .env.example .env.local

# 4. Iniciar servidor de desarrollo
npm run dev
```

El servidor estará disponible en `http://localhost:5173`

## 🔧 Configuración de Variables de Entorno

El proyecto usa la siguiente variable de entorno:

- `VITE_API_BASE_URL`: URL base del backend API
  - **Desarrollo**: `http://localhost:8000/api/v1`
  - **Producción**: `https://prodesal-backend.onrender.com/api/v1`

El archivo `.env.local` ya está configurado para desarrollo. Para producción, Vercel usará `.env.production`.

## 📦 Build para Producción

```bash
npm run build
```

Esto generará los archivos optimizados en la carpeta `dist/`.

Para probar la build localmente:
```bash
npm run preview
```

## 🌐 Despliegue en Vercel

### Pasos para desplegar:

1. **Conectar Git con Vercel**
   - Ve a https://vercel.com/new
   - Importa el repositorio desde GitHub

2. **Configurar el proyecto**
   - Framework: Selecciona **Vite**
   - Root Directory: `./frontend` (si está en una subcarpeta)
   - Build Command: `npm run build` (debería ser automático)
   - Output Directory: `dist` (debería ser automático)

3. **Establecer variables de entorno en Vercel**
   - Ve a **Settings → Environment Variables**
   - Agrega:
     ```
     VITE_API_BASE_URL = https://prodesal-backend.onrender.com/api/v1
     ```

4. **Desplegar**
   - Haz push a la rama principal (main/master)
   - Vercel desplegará automáticamente

## 📊 Endpoints del Backend

El frontend se conecta a estos endpoints en `https://prodesal-backend.onrender.com`:

- `GET, POST /api/v1/clientes/` - Listar/crear clientes
- `GET, PUT, DELETE /api/v1/clientes/{id}/` - Detalle cliente
- `POST /api/v1/clientes/upload-excel/` - Cargar Excel
- `GET, POST /api/v1/asuntos/` - Listar/crear asuntos
- `GET, POST /api/v1/asistencias/` - Listar/crear asistencias
- `GET, POST /api/v1/hogar/` - Fichas de hogar
- `GET, POST /api/v1/carga-familiar/` - Carga familiar
- `GET, POST /api/v1/informacion-salud/` - Info salud
- `GET, POST /api/v1/redes/` - Redes conocidas
- `GET, POST /api/v1/registro-social/` - Registro social
- `GET, POST /api/v1/anotaciones/` - Anotaciones

## 🛠️ Stack Tecnológico

- **Vue 3** - Framework frontend
- **Vite** - Build tool
- **Axios** - Cliente HTTP
- **Vue Router** - Enrutamiento
- **Pinia** - State management
- **Tailwind CSS** - Utilidades de estilos
- **Chart.js + Vue-ChartJS** - Gráficos

## 📝 Notas Importantes

- El `baseURL` de Axios se configura automáticamente según el entorno
- Los tokens de autenticación se almacenan en `localStorage`
- Hay un interceptor que maneja la renovación automática de tokens
- En caso de error 401 (no autorizado), el usuario será redirigido a login

## 🔐 Seguridad

- No comitas `.env.local` en git (ya está en `.gitignore`)
- Las variables de entorno de producción se deben configurar en Vercel
- Los tokens se almacenan solo en el cliente (localStorage)
