# 🎨 Guia de Ícones para Extensão

## Usando arquivos .ico

### Opção 1: Arquivo .ico único (Simplificado)

Para usar um único arquivo `.ico` na toolbar da extensão:

```json
"action": {
  "default_popup": "popup.html",
  "default_icon": "icons/icon.ico"
}
```

**Vantagens:**

- Um único arquivo para gerenciar
- Browsers extraem automaticamente os tamanhos necessários
- Ideal para a toolbar/ícone de ação

### Opção 2: Arquivos PNG individuais (Recomendado)

Para melhor qualidade em diferentes contextos:

```json
"icons": {
  "16": "icons/icon16.png",
  "32": "icons/icon32.png",
  "48": "icons/icon48.png",
  "128": "icons/icon128.png"
}
```

### Opção 3: Combinação (Melhor prática)

```json
"action": {
  "default_popup": "popup.html",
  "default_icon": "icons/icon.ico"
},
"icons": {
  "16": "icons/icon16.png",
  "32": "icons/icon32.png",
  "48": "icons/icon48.png",
  "128": "icons/icon128.png"
}
```

## 📐 Tamanhos necessários

| Tamanho | Uso                          |
| ------- | ---------------------------- |
| 16x16   | Favicon, toolbar (Chrome)    |
| 32x32   | Toolbar em telas retina      |
| 48x48   | Página de extensões          |
| 128x128 | Chrome Web Store, instalação |

## 🛠️ Como criar os ícones

### Método 1: Ferramenta Online

1. Acesse: https://www.favicon-generator.org/
2. Faça upload de uma imagem (recomendado: 512x512 PNG)
3. Baixe o pacote com todos os tamanhos

### Método 2: ImageMagick (Linha de comando)

```bash
# Instalar ImageMagick
brew install imagemagick  # macOS
# ou
sudo apt-get install imagemagick  # Linux

# Criar arquivo .ico multi-tamanho
convert icon.png -define icon:auto-resize=16,32,48,128 icon.ico

# Criar PNGs individuais
convert icon.png -resize 16x16 icon16.png
convert icon.png -resize 32x32 icon32.png
convert icon.png -resize 48x48 icon48.png
convert icon.png -resize 128x128 icon128.png
```

### Método 3: Photoshop/GIMP

1. Crie uma imagem 128x128
2. Salve como PNG em diferentes tamanhos
3. Para .ico: use plugins específicos ou ferramentas online

## 📁 Estrutura recomendada

```
TicketSync/
├── icons/
│   ├── icon.ico          # Para action (toolbar)
│   ├── icon16.png        # Para manifest icons
│   ├── icon32.png
│   ├── icon48.png
│   └── icon128.png
└── manifest.json
```

## 🎯 Dicas de Design

1. **Simplicidade**: Ícones pequenos (16x16) precisam ser simples
2. **Contraste**: Funcione bem em temas claro e escuro
3. **Margens**: Deixe ~10% de margem nas bordas
4. **Cores**: Use cores sólidas e vibrantes
5. **Teste**: Visualize em diferentes tamanhos antes de finalizar

## 🔄 Script de conversão automática

Adicione ao seu `build.sh`:

```bash
# Se você tem ImageMagick instalado
if command -v convert &> /dev/null; then
  echo "🎨 Convertendo ícone..."
  if [ -f "icons/source.png" ]; then
    convert icons/source.png -define icon:auto-resize=16,32,48 icons/icon.ico
    convert icons/source.png -resize 16x16 icons/icon16.png
    convert icons/source.png -resize 32x32 icons/icon32.png
    convert icons/source.png -resize 48x48 icons/icon48.png
    convert icons/source.png -resize 128x128 icons/icon128.png
  fi
fi
```

## 📝 Formato do arquivo .ico

Arquivos `.ico` podem conter múltiplos tamanhos em um único arquivo:

- Windows nativamente suporta
- Chrome/Edge extraem o tamanho apropriado automaticamente
- Reduz número de arquivos no projeto

## ⚠️ Observações importantes

- **Edge**: Suporta `.ico` perfeitamente (herança do Windows)
- **Chrome**: Prefere PNG mas suporta `.ico`
- **Qualidade**: PNG geralmente oferece melhor qualidade
- **Compatibilidade**: Use ambos para máxima compatibilidade
