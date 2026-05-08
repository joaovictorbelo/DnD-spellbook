# DnD-spellbook
The easiest way for casters to organize their spells and mana

---

# ✨ Funcionalidades

- 📚 Visualização de feitiços em:
  - Cards
  - Lista

- 🔎 Filtros de feitiços por:
  - Nível
  - Escola de magia
  - Classe

- ➕ Adicionar e remover feitiços do grimório

- 🧠 Gerenciamento de:
  - Slots de magia
  - Mana/recursos mágicos
  - Componentes materiais

- ⭐ Favoritar feitiços

- 📖 Consulta rápida de descrição, alcance, duração e componentes

- 💾 Persistência local de dados

- ⚡ Interface rápida e responsiva

---

# 🛠️ Stack Utilizada

- ⚛️ React
- ⚡ Vite
- 🐻 Zustand
- 🎨 TailwindCSS
- 📄 PapaParse

---

# 📁 Estrutura Inicial do Projeto

```bash
src/
│
├── assets/
├── components/
│   ├── SpellCard/
│   ├── SpellList/
│   ├── Filters/
│   └── UI/
│
├── pages/
│   ├── Home/
│   └── Spellbook/
│
├── store/
│   └── spellStore.ts
│
├── services/
│   └── parser.ts
│
├── types/
│   └── spell.ts
│
├── data/
│   └── spells.csv
│
├── hooks/
│
├── utils/
│
├── App.tsx
└── main.tsx
```

---

# 🚀 Instalação

Clone o repositório:

```bash
git clone <url-do-repositorio>
```

Entre na pasta do projeto:

```bash
cd grimorio-digital
```

Instale as dependências:

```bash
npm install
```

Inicie o projeto:

```bash
npm run dev
```

---

# 📦 Scripts

```bash
npm run dev       # Ambiente de desenvolvimento
npm run build     # Build de produção
npm run preview   # Preview da build
```

---

# 🧩 Possíveis Features Futuras

- 🔐 Login e autenticação
- ☁️ Sincronização em nuvem
- 🎲 Integração com fichas de personagem
- 📱 PWA/mobile friendly
- 🗂️ Criação de múltiplos grimórios
- 🧪 Sistema de preparação de magias
- 🎨 Temas personalizados
- 🔊 Sons e animações mágicas
- 🤝 Compartilhamento de grimórios

---

# 🎯 Objetivo do Projeto

O objetivo é criar uma ferramenta moderna e intuitiva para jogadores de D&D organizarem seus feitiços sem depender de PDFs ou consultas demoradas durante as sessões.

---

# 📄 Licença

Este projeto está sob a licença MIT.

---

# 🧙 Inspiração

Inspirado na necessidade de tornar o gerenciamento de magia em campanhas de D&D mais rápido, visual e divertido.
