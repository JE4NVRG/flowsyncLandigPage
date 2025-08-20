# 🚀 FlowSync Pro - Landing Page

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![MIT License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](https://choosealicense.com/licenses/mit/)

> Uma landing page moderna e interativa para o SaaS FlowSync Pro, desenvolvida com HTML5, CSS3 e JavaScript puro. Projeto focado em UX refinada, microinterações, acessibilidade e performance otimizada para portfólio profissional.

## 📋 Sobre o Projeto

FlowSync Pro é uma landing page fictícia para uma plataforma SaaS de automação de fluxos de trabalho. O projeto demonstra habilidades avançadas em desenvolvimento frontend, implementando as melhores práticas de UX/UI, acessibilidade, SEO e performance sem o uso de bibliotecas externas.

## 🎯 Preview

### Desktop
![Desktop Preview](./assets/images/hero-dashboard.svg)

### Mobile
*[Screenshot mobile placeholder - será adicionado após deploy]*

## 🌐 Demonstração ao Vivo

🔗 **[Ver Demonstração](https://seu-deploy-url.vercel.app)** *(URL será atualizada após deploy)*

## ✨ Funcionalidades Implementadas

### 🎨 Interface e Interação
- **Hero Typewriter**: Animação de texto digitado automaticamente
- **Modal de Vídeo**: Modal acessível para demonstração (Esc para fechar, foco gerenciado)
- **Números Animados**: Contagem animada (10k+, 50M+, 99.9%) ao entrar no viewport
- **Carrossel Inteligente**: Autoplay com pausa no hover e suporte a swipe mobile
- **FAQ Multi-abertura**: Permite expandir múltiplos itens simultaneamente
- **Dark Mode**: Toggle visível na navbar com persistência local
- **Navbar Sticky**: Fixa no topo com sombra suave no scroll
- **Scroll Suave**: Navegação suave para âncoras internas

### 🎯 UX e Microinterações
- **Estados Hover Ricos**: Botões com gradiente e microelevação
- **Cards Interativos**: Efeitos de tilt e zoom com sombras sutis
- **Animações CSS**: Transições suaves usando @keyframes e IntersectionObserver
- **Feedback Visual**: Estados de foco visíveis para navegação por teclado

### ♿ Acessibilidade
- **Navegação por Teclado**: Tab order funcional em todos os componentes
- **Atributos ARIA**: Labels e roles apropriados em modal, carrossel e acordeões
- **Contraste**: Cores que atendem WCAG 2.1 AA
- **Textos Alternativos**: Descrições em todas as imagens e ícones
- **Semântica HTML5**: Estrutura hierárquica correta (H1 único, H2 nas seções)

## 📁 Estrutura do Projeto

```
FlowSync Pro/
├── index.html              # Estrutura HTML5 semântica
├── styles.css              # Estilos CSS3 principais
├── theme.css               # Variáveis CSS (cores, spacing, tokens)
├── script.js               # JavaScript vanilla modular
├── README.md               # Documentação profissional
└── assets/
    ├── icons/
    │   ├── favicon.svg         # Favicon monograma "JE"
    │   ├── logo.svg            # Logo FlowSync Pro
    │   ├── github.svg          # Ícone GitHub
    │   └── [outros ícones]     # Ícones SVG otimizados
    └── images/
        ├── hero-dashboard.svg  # Imagem principal hero
        ├── og-image.svg        # Open Graph image
        ├── avatar-*.svg        # Avatares depoimentos
        └── company-*.svg       # Logos empresas parceiras
```

## 🚀 Como Rodar Localmente

### Pré-requisitos
- Navegador web moderno
- Servidor local (recomendado)

### Instalação

1. **Clone o repositório**
   ```bash
   git clone https://github.com/JE4NVRG/flowsync-pro-landing
   cd flowsync-pro-landing
   ```

2. **Inicie um servidor local**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js
   npx serve .
   
   # PHP
   php -S localhost:8000
   ```

3. **Acesse no navegador**
   ```
   http://localhost:8000
   ```

## 🔍 SEO & Metadados

### Implementações SEO
- **Meta Tags**: Title e description otimizados (≤160 chars)
- **Open Graph**: og:title, og:description, og:image, og:type=website
- **Twitter Cards**: twitter:card=summary_large_image, twitter:creator
- **Favicon**: Monograma "JE" em SVG otimizado
- **Structured Data**: Schema.org markup para melhor indexação
- **Headings Hierárquicos**: H1 único no hero, H2 nas seções principais

### Meta Tags Implementadas
```html
<meta name="description" content="FlowSync Pro - Plataforma SaaS de automação...">
<meta property="og:title" content="FlowSync Pro - Automação Inteligente">
<meta property="og:image" content="./assets/images/og-image.svg">
<meta name="twitter:card" content="summary_large_image">
```

## ♿ Acessibilidade Implementada

### Recursos de A11y
- **Navegação por Teclado**: Tab order lógico e focus indicators
- **Screen Readers**: Atributos aria-label, aria-expanded, role
- **Contraste**: Todas as cores atendem WCAG 2.1 AA (4.5:1)
- **Semântica**: HTML5 semântico com landmarks apropriados
- **Textos Alternativos**: Alt text descritivo em todas as imagens
- **Estados de Foco**: Indicadores visuais claros para navegação

### Atributos ARIA Utilizados
```html
<nav role="navigation" aria-label="Navegação principal">
<button aria-expanded="false" aria-controls="modal">
<section aria-labelledby="benefits-title">
```

## 📊 Performance & Otimização

### Metas Lighthouse (≥90 em todas as categorias)
- 🎯 **Performance**: 95+
- ♿ **Accessibility**: 95+
- ✅ **Best Practices**: 95+
- 🔍 **SEO**: 95+

### Otimizações Implementadas
- **Lazy Loading**: Imagens não críticas carregadas sob demanda
- **Preload Fontes**: Inter font com preload e font-display: swap
- **JavaScript Otimizado**: Script com defer, não bloqueia renderização
- **SVGs Otimizados**: Ícones e imagens vetoriais sem atributos desnecessários
- **CSS Variables**: Sistema de design tokens para manutenibilidade
- **Compressão Ready**: Estrutura preparada para gzip/brotli

### Técnicas de Performance
```html
<!-- Preload crítico -->
<link rel="preload" href="fonts/inter.woff2" as="font" type="font/woff2">

<!-- Lazy loading -->
<img src="image.svg" loading="lazy" alt="Descrição">

<!-- JavaScript otimizado -->
<script src="script.js" defer></script>
```

## 🔮 Melhorias Futuras

### 📈 Funcionalidades
- [ ] Integração com Google Analytics 4
- [ ] Sistema de A/B testing para CTAs
- [ ] Integração com CMS headless (Strapi/Contentful)
- [ ] Formulários com validação avançada
- [ ] Chatbot integrado
- [ ] Testes automatizados (Jest, Cypress)

### 🎨 Design & UX
- [ ] Mais microinterações e animações
- [ ] Tema personalizado por usuário
- [ ] Modo de alto contraste
- [ ] Suporte a idiomas múltiplos (i18n)
- [ ] Progressive Web App (PWA)

### 🛠️ Técnico
- [ ] Service Worker para cache offline
- [ ] Web Components para reutilização
- [ ] TypeScript para type safety
- [ ] Build process com Vite/Webpack
- [ ] CI/CD pipeline automatizado

## 👨‍💻 Contato

**JE4NVRG**
- 📧 Email: [jean@je4ndev.com](mailto:jean@je4ndev.com)
- 🐙 GitHub: [github.com/JE4NVRG](https://github.com/JE4NVRG)
- 💼 Portfolio: *[Link será adicionado]*

## 📄 Licença

Este projeto está sob a licença MIT. Consulte o arquivo [LICENSE](LICENSE) para mais detalhes.

---

<div align="center">

**⭐ Se este projeto foi útil, considere dar uma estrela!**

**🚀 FlowSync Pro - Automatize. Otimize. Cresça.**

*Desenvolvido com ❤️ por [JE4NVRG](https://github.com/JE4NVRG)*

</div>