# TicketSync Extension

Uma extensão simples para Google Chrome e Microsoft Edge, desenvolvida em TypeScript.

## 🚀 Características

- ✅ Compatível com Chrome e Edge (Manifest V3)
- ✅ Desenvolvida em TypeScript
- ✅ Interface moderna e responsiva
- ✅ Sistema de armazenamento local
- ✅ Design com gradiente moderno

## 📋 Pré-requisitos

- Node.js (versão 14 ou superior)
- npm ou yarn

## 🛠️ Instalação

1. Clone o repositório e instale as dependências:

```bash
npm install
```

2. Compile o projeto:

```bash
npm run build
```

Ou use o script de build:

```bash
chmod +x build.sh
./build.sh
```

## 📦 Estrutura do Projeto

```
TicketSync/
├── src/
│   ├── popup.ts       # Lógica principal em TypeScript
│   ├── popup.html     # Interface do usuário
│   └── popup.css      # Estilos
├── dist/              # Arquivos compilados (gerado após build)
├── manifest.json      # Configuração da extensão
├── tsconfig.json      # Configuração do TypeScript
├── package.json       # Dependências do projeto
└── build.sh          # Script de build
```

## 🎯 Como Usar

### Instalando no Chrome

1. Abra o Chrome e navegue até `chrome://extensions/`
2. Ative o **Modo do desenvolvedor** no canto superior direito
3. Clique em **Carregar sem compactação**
4. Selecione a pasta `dist` do projeto

### Instalando no Edge

1. Abra o Edge e navegue até `edge://extensions/`
2. Ative o **Modo do desenvolvedor** no painel esquerdo
3. Clique em **Carregar sem compactação**
4. Selecione a pasta `dist` do projeto

## 🔧 Scripts Disponíveis

- `npm run build` - Compila o TypeScript e copia os arquivos necessários
- `npm run watch` - Compila o TypeScript em modo watch
- `npm run clean` - Remove a pasta dist

## 💡 Funcionalidades

- **Salvar Configuração**: Salva a configuração atual com timestamp
- **Limpar**: Remove todas as configurações salvas
- **Status Visual**: Feedback visual para todas as ações

## 🎨 Personalização

Você pode personalizar a extensão editando:

- `src/popup.css` - Para alterar o visual
- `src/popup.ts` - Para adicionar novas funcionalidades
- `manifest.json` - Para alterar permissões e configurações

## 📝 Licença

MIT
