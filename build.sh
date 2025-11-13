#!/bin/bash

# Script de build para a extensão TicketSync

echo "🔨 Iniciando build da extensão TicketSync..."

# Limpar diretório dist
echo "🧹 Limpando diretório dist..."
rm -rf dist
mkdir -p dist

# Compilar TypeScript
echo "📦 Compilando TypeScript..."
npx tsc

if [ $? -ne 0 ]; then
    echo "❌ Erro ao compilar TypeScript"
    exit 1
fi

# Copiar arquivos estáticos
echo "📋 Copiando arquivos estáticos..."
cp src/popup.html dist/
cp src/popup.css dist/
cp src/logo.ico dist/
cp manifest.json dist/

echo "✅ Logo copiado: logo.ico"

echo "✅ Build concluído com sucesso!"
echo "📁 Arquivos de saída em: ./dist"
echo ""
echo "Para instalar a extensão:"
echo "1. Chrome: Abra chrome://extensions/"
echo "2. Edge: Abra edge://extensions/"
echo "3. Ative 'Modo do desenvolvedor'"
echo "4. Clique em 'Carregar sem compactação'"
echo "5. Selecione a pasta 'dist'"
