# ⬡ NEXUS Hardware — Catálogo Digital

Catálogo digital de produtos de hardware com tema escuro e neon. Desenvolvido com React + Vite.

---

## 🚀 Como rodar

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar servidor de desenvolvimento
npm run dev

# 3. Abrir no navegador
# http://localhost:5173
```

---

## 📁 Estrutura de Arquivos

```
nexus-hardware/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navbar fixa com logo e menu responsivo
│   │   ├── Header.module.css
│   │   ├── Slideshow.jsx       # Carrossel automático com produtos em destaque
│   │   ├── Slideshow.module.css
│   │   ├── ProductCard.jsx     # Card reutilizável com hover e quick actions
│   │   ├── ProductCard.module.css
│   │   ├── CategoryList.jsx    # Filtro visual por categoria
│   │   ├── CategoryList.module.css
│   │   ├── Footer.jsx          # Rodapé com newsletter, links e contato
│   │   └── Footer.module.css
│   ├── pages/
│   │   ├── HomePage.jsx        # Página principal com todas as seções
│   │   └── HomePage.module.css
│   ├── data/
│   │   └── products.js         # Array com 12 produtos e 7 categorias
│   ├── styles/
│   │   └── global.css          # Variáveis CSS, reset e utilitários
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

---

## ✨ Funcionalidades

- **Slideshow automático** com produtos em destaque (troca a cada 5s)
- **Filtro por categoria** com contagem de produtos
- **Ordenação** por preço e avaliação
- **Seção de promoções** com destaque visual verde neon
- **Banner de stats** com animações
- **Newsletter** no rodapé
- **Design responsivo** (desktop, tablet, mobile)
- **Hover effects** com quick-add ao carrinho
- **Tema escuro** com acentos em cyan e verde neon

---

## 🎨 Design System

| Token | Valor |
|-------|-------|
| Fundo primário | `#080c10` |
| Acento cyan | `#00e5ff` |
| Acento verde | `#39ff14` |
| Fonte display | Rajdhani |
| Fonte corpo | Exo 2 |

---

## 🛠 Tecnologias

- React 18
- Vite 5
- CSS Modules
- Google Fonts (Rajdhani + Exo 2)
