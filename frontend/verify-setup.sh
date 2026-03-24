#!/bin/bash
# Script de verificación rápida para asegurar que el proyecto está listo para Vercel

echo "🔍 Verificando configuración del proyecto..."
echo ""

# Verificar que estamos en la carpeta correcta
if [ ! -f "package.json" ]; then
    echo "❌ Error: No se encuentra package.json. Ejecuta este script desde la carpeta 'frontend'"
    exit 1
fi

echo "✅ package.json encontrado"

# Verificar archivos de entorno
if [ -f ".env.example" ]; then
    echo "✅ .env.example existe"
else
    echo "⚠️  .env.example no encontrado"
fi

if [ -f ".env.local" ]; then
    echo "✅ .env.local existe"
else
    echo "⚠️  .env.local no encontrado"
fi

if [ -f ".env.production" ]; then
    echo "✅ .env.production existe"
else
    echo "⚠️  .env.production no encontrado"
fi

if [ -f "vercel.json" ]; then
    echo "✅ vercel.json existe"
else
    echo "⚠️  vercel.json no encontrado"
fi

echo ""
echo "📝 Verificando archivos de configuración..."

# Verificar que client.js usa variables de entorno
if grep -q "import.meta.env.VITE_API_BASE_URL" "src/api/client.js"; then
    echo "✅ client.js usa variables de entorno"
else
    echo "❌ client.js NO usa variables de entorno"
fi

# Verificar que no hay URLs hardcodeadas problemáticas
if grep -q "localhost:8000" "src/api/client.js"; then
    # Está bien si está como fallback
    if grep -q "import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000" "src/api/client.js"; then
        echo "✅ Fallback a localhost:8000 para desarrollo"
    else
        echo "⚠️  Posible URL hardcodeada en client.js"
    fi
fi

echo ""
echo "📦 Verificando dependencias..."

if [ -d "node_modules" ]; then
    echo "✅ node_modules existe (dependencias instaladas)"
else
    echo "⚠️  node_modules no existe - ejecuta 'npm install'"
fi

echo ""
echo "🔨 Verificando scripts en package.json..."

if grep -q '"build": "vite build"' "package.json"; then
    echo "✅ Script 'build' disponible"
else
    echo "❌ Script 'build' no encontrado"
fi

if grep -q '"dev": "vite"' "package.json"; then
    echo "✅ Script 'dev' disponible"
else
    echo "❌ Script 'dev' no encontrado"
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✅ Verificación completada"
echo ""
echo "Próximos pasos:"
echo "1. npm install (si no lo has hecho)"
echo "2. npm run build"
echo "3. npm run preview (para probar build localmente)"
echo "4. Configurar en Vercel:"
echo "   - Root Directory: ./frontend"
echo "   - Build Command: npm run build"
echo "   - Environment: VITE_API_BASE_URL=https://prodesal-backend.onrender.com/api/v1"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
