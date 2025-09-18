# WI-FI CONECTA+ - Site Oficial

Site profissional da WI-FI CONECTA+, provedor de internet banda larga com fibra óptica e Wi-Fi 6.

## 🚀 Deploy no Netlify

### Método 1: Deploy Automático via Git

1. **Conecte seu repositório:**
   - Acesse [Netlify](https://netlify.com)
   - Clique em "New site from Git"
   - Conecte seu repositório GitHub/GitLab/Bitbucket

2. **Configure as build settings:**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Node version: `18`

3. **Deploy automático:**
   - O site será deployado automaticamente a cada push

### Método 2: Deploy Manual

1. **Build local:**
   ```bash
   npm install
   npm run build
   ```

2. **Upload da pasta dist:**
   - Acesse Netlify Dashboard
   - Arraste a pasta `dist` para o deploy manual

## 🔧 Configurações Importantes

### Variáveis de Ambiente (Netlify Dashboard)

Configure estas variáveis no painel do Netlify:

```
VITE_WHATSAPP_NUMBER=553190733964
VITE_SITE_URL=https://seu-dominio.netlify.app
```

### Domínio Personalizado

1. **Adicionar domínio:**
   - Site settings → Domain management
   - Add custom domain

2. **Configurar DNS:**
   - Aponte seu domínio para Netlify
   - SSL será configurado automaticamente

## 📱 Funcionalidades

- ✅ Design responsivo
- ✅ Integração WhatsApp
- ✅ Formulário de cobertura
- ✅ Planos de internet e móvel
- ✅ SEO otimizado
- ✅ Performance otimizada

## 🛠️ Desenvolvimento Local

```bash
# Instalar dependências
npm install

# Servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview
```

## 📞 Contato

- WhatsApp: (31) 9073-3964
- Email: contato@wificonectamais.com.br

---

Desenvolvido com React + Vite + Tailwind CSS