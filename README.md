<div align="center">

# 🥋 Academia FERA Taekwondo

Um site institucional completo para uma academia de Taekwondo, com galeria, calendário de horários e formulário de contato, construído com HTML, CSS e JavaScript puros.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow?style=for-the-badge)

[🔗 Ver Demo](https://academia-fera.vercel.app)

</div>

---

## 📌 Sobre o Projeto

Este projeto é um site institucional para a **Academia FERA Taekwondo**, com foco em **apresentação de negócio local e captação de alunos**, criado para praticar fundamentos de front-end em um projeto de maior porte: múltiplas seções, galeria com abas e modal, calendário de horários, integração com Google Maps e formulário de contato. É um site 100% front-end, sem back-end real, mas com estrutura pronta para receber um servidor de envio de e-mails no futuro.

## 🖼️ Demonstração

<div align="center">

![Demonstração do site](src/images/demo.gif)

</div>

> 💡 Acesse a [demo ao vivo](https://academia-fera.vercel.app) para navegar pelo site completo.

## ✨ Funcionalidades

- 🧭 Header fixo com efeito de scroll e navegação suave entre seções
- 📱 Menu mobile responsivo (hambúrguer), com fechamento automático
- 🦸 Hero Section com animações de entrada
- 💚 Seção "Sobre Nós" com cards de valores
- 🥇 Seção do Mestre, com biografia
- 🖼️ Galeria de fotos e vídeos com abas (tabs) e modal de visualização ampliada
- 📅 Calendário de horários e eventos
- 🗺️ Mapa do Google Maps integrado
- 📩 Formulário de contato com validação HTML5 e mensagem de sucesso (frontend)
- 🔗 Links para redes sociais
- 🎨 Tema visual verde clean

## 🛠️ Tecnologias

| Tecnologia | Uso |
|---|---|
| ![HTML5](https://img.shields.io/badge/-HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) | Estrutura da página |
| ![CSS3](https://img.shields.io/badge/-CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) | Estilização, responsividade e animações |
| ![JavaScript](https://img.shields.io/badge/-JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) | Menu mobile, galeria, modal e formulário |
| ![Google Maps](https://img.shields.io/badge/-Google%20Maps-4285F4?style=flat-square&logo=googlemaps&logoColor=white) | Mapa de localização incorporado (iframe) |

## 🚀 Como Executar

```bash
# Clone o repositório
git clone https://github.com/Geandysson/Academia-FERA.git

# Acesse a pasta do projeto
cd Academia-FERA

# Abra o index.html no navegador
# (ou use a extensão Live Server no VS Code)
```

Não há dependências para instalar é um projeto 100% front-end estático. O único recurso externo é o mapa incorporado do Google Maps.

## 📂 Estrutura do Projeto

```
Academia-FERA/
├── src/
│   └── images/       # Fotos e imagens usadas no site
├── index.html          # Estrutura principal da página
├── styles.css           # Todos os estilos CSS
└── script.js             # Menu, galeria, modal e formulário
```

## 🎯 Aprendizados

- Estruturação de site institucional com múltiplas seções longas
- Implementação de galeria com abas (fotos/vídeos) e modal de imagem
- Criação de calendário de horários e eventos com HTML/CSS
- Integração de mapa externo via iframe (Google Maps Embed API)
- Validação de formulário e feedback visual de sucesso, 100% no frontend
- Organização de projeto front-end de maior porte, com separação clara de responsabilidades

## 📝 Notas Importantes

- **Google Maps:** o mapa usa uma chave de API pública de exemplo. Para uso em produção, gere uma chave própria no [Google Cloud Console](https://console.cloud.google.com/) e substitua na URL do iframe em `index.html`.
- **Formulário de contato:** atualmente exibe apenas uma mensagem de sucesso (frontend only). Para envio real de e-mails, é necessário adicionar um back-end (PHP, Node.js, etc.).
- **Personalização de cores:** as cores principais estão centralizadas em `styles.css` (`#03a547`, `#047857`, `#10b981`, `#0d9488`) — basta buscar e substituir esses valores para trocar a paleta.

## 👤 Autor

**Geandysson**

[![GitHub](https://img.shields.io/badge/-GitHub-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/Geandysson)

---