# Academia Viana - Taekwondo Website
## HTML, CSS & JavaScript Puro

Este é um site profissional para uma Academia de Taekwondo, desenvolvido com HTML, CSS e JavaScript puros (sem frameworks).

## 📁 Estrutura de Arquivos

```
/html-version/
├── index.html      # Estrutura HTML completa do site
├── styles.css      # Todos os estilos CSS
├── script.js       # Funcionalidades JavaScript
└── README.md       # Este arquivo
```

## 🚀 Como Usar

### Opção 1: Abrir Diretamente no Navegador
1. Navegue até a pasta `/html-version/`
2. Clique duas vezes no arquivo `index.html`
3. O site abrirá no seu navegador padrão

### Opção 2: Servidor Local (Recomendado)
Para melhor experiência, use um servidor local:

**Com Python:**
```bash
cd /app/html-version
python3 -m http.server 8080
```
Acesse: http://localhost:8080

**Com Node.js (http-server):**
```bash
cd /app/html-version
npx http-server -p 8080
```
Acesse: http://localhost:8080

**Com PHP:**
```bash
cd /app/html-version
php -S localhost:8080
```
Acesse: http://localhost:8080

### Opção 3: Live Server (VS Code)
1. Instale a extensão "Live Server" no VS Code
2. Clique com botão direito em `index.html`
3. Selecione "Open with Live Server"

## 🎨 Personalização

### Cores
As cores principais estão definidas no arquivo `styles.css`:
- Verde Principal: `#059669`
- Verde Escuro: `#047857`
- Verde Claro: `#10b981`
- Esmeralda: `#10b981`
- Teal: `#14b8a6`

Para alterar as cores, busque por esses valores no arquivo CSS e substitua.

### Conteúdo
Edite o arquivo `index.html` para alterar:
- Textos
- Imagens (URLs das imagens)
- Informações de contato
- Horários
- Eventos

### Logo
Substitua a URL da imagem do logo em duas locações no `index.html`:
```html
<img src="SUA_URL_AQUI" alt="Academia Viana Logo">
```

## 📱 Recursos

### Funcionalidades Implementadas
✅ Design Responsivo (Mobile, Tablet, Desktop)
✅ Menu de Navegação com Scroll Suave
✅ Menu Mobile Hamburger
✅ Hero Section com Animações
✅ Seção Sobre Nós com Cards de Valores
✅ Seção do Mestre com Biografia
✅ Galeria de Fotos e Vídeos com Tabs
✅ Modal de Visualização de Imagens
✅ Calendário de Horários e Eventos
✅ Mapa do Google Maps Integrado
✅ Formulário de Contato Funcional (Frontend)
✅ Links para Redes Sociais
✅ Footer Completo
✅ Animações de Scroll
✅ Tema Verde Clean

### Navegação
- Header fixo com efeito de scroll
- Menu responsivo para mobile
- Navegação suave entre seções
- Fechamento automático do menu mobile

### Galeria
- Alternância entre Fotos e Vídeos
- Modal para visualização ampliada
- Hover effects
- Informações de cada mídia

### Formulário
- Validação HTML5
- Mensagem de sucesso
- Reset automático
- Design limpo e moderno

## 🌐 Compatibilidade

- ✅ Chrome/Edge (Última versão)
- ✅ Firefox (Última versão)
- ✅ Safari (Última versão)
- ✅ Opera (Última versão)
- ✅ Mobile Browsers

## 📝 Notas Importantes

### Google Maps
O mapa está usando uma chave de API pública. Para uso em produção:
1. Crie uma chave própria no [Google Cloud Console](https://console.cloud.google.com/)
2. Substitua a chave na URL do iframe em `index.html`:
```html
src="https://www.google.com/maps/embed/v1/place?key=SUA_CHAVE_AQUI&q=..."
```

### Formulário de Contato
O formulário atualmente exibe apenas uma mensagem de sucesso (frontend only).
Para enviar emails reais, você precisará adicionar um backend (PHP, Node.js, etc.).

### Imagens
As imagens atuais são genéricas do Unsplash/Pexels. Substitua pelas fotos reais da academia.

## 🔧 Modificações Comuns

### Alterar Telefone e Email
Procure por:
- `(79) 99999-9999` 
- `contato@academiaviana.com`

E substitua em todos os lugares no `index.html`.

### Alterar Endereço
Procure por:
- `Rua Denisia Cristina Bastos, Bugio, 141. Aracaju-SE`

E atualize no `index.html` e na URL do Google Maps.

### Alterar Redes Sociais
Procure por `https://instagram.com`, `https://facebook.com`, `https://youtube.com`
e substitua pelos links reais das redes sociais.

### Alterar Horários
Edite a seção "Schedule" no `index.html` para mudar os horários de treino.

## 📦 Hospedagem

### Opções Gratuitas
- **Netlify**: Arraste a pasta e solte no site
- **Vercel**: Upload via GitHub ou diretamente
- **GitHub Pages**: Commit no repositório e ative nas configurações
- **Firebase Hosting**: `firebase deploy`

### Passo a Passo (Netlify)
1. Acesse [netlify.com](https://netlify.com)
2. Arraste a pasta `/html-version/` para o site
3. Seu site estará online em segundos!

## 💡 Dicas

1. **Otimização de Imagens**: Comprima as imagens antes de usar
2. **SEO**: Adicione meta tags no `<head>` do HTML
3. **Analytics**: Adicione Google Analytics se necessário
4. **Performance**: Minimize CSS e JS para produção
5. **Backup**: Mantenha cópias dos arquivos

## 📞 Suporte

Para dúvidas ou problemas:
1. Verifique se todos os arquivos estão na mesma pasta
2. Teste em diferentes navegadores
3. Verifique o Console do navegador (F12) para erros

## ✨ Créditos

- Design: Academia Viana
- Desenvolvimento: HTML, CSS, JavaScript Puro
- Imagens: Unsplash & Pexels (temporárias)
- Ícones: SVG inline

---

**Desenvolvido com ❤️ para formar guerreiros**

© 2026 Academia Viana Taekwondo
