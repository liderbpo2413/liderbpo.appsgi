# 🚀 Guia de Deploy Permanente - Sistema de Gestão Integrado

Este guia fornece instruções passo a passo para transformar seu sistema em um site permanente e acessível 24/7.

---

## 📋 Opções de Deploy

### ✅ Opção 1: Vercel (Recomendado - Mais Fácil)

**Vantagens:**
- Gratuito para projetos pequenos
- Deploy automático via Git
- HTTPS incluído
- Suporte a Node.js nativo

**Passos:**

1. **Crie uma conta em [vercel.com](https://vercel.com)**
   - Use sua conta GitHub, GitLab ou Bitbucket

2. **Prepare o repositório Git:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/seu-usuario/seu-repo.git
   git push -u origin main
   ```

3. **Importe o projeto na Vercel:**
   - Acesse [vercel.com/new](https://vercel.com/new)
   - Clique em "Import Git Repository"
   - Selecione seu repositório

4. **Configure as variáveis de ambiente:**
   - Vá para "Settings" → "Environment Variables"
   - Adicione:
     - `NODE_ENV` = `production`
     - `SESSION_SECRET` = `seu-valor-seguro-aqui`

5. **Clique em "Deploy"**

6. **Seu site estará em:** `https://seu-projeto.vercel.app`

---

### ✅ Opção 2: Heroku

**Vantagens:**
- Suporte completo a Node.js
- Banco de dados integrado (PostgreSQL)
- Fácil escalabilidade

**Passos:**

1. **Crie uma conta em [heroku.com](https://heroku.com)**

2. **Instale o Heroku CLI:**
   ```bash
   npm install -g heroku
   ```

3. **Faça login:**
   ```bash
   heroku login
   ```

4. **Crie o aplicativo:**
   ```bash
   heroku create seu-app-name
   ```

5. **Configure as variáveis de ambiente:**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set SESSION_SECRET=seu-valor-seguro-aqui
   ```

6. **Faça o deploy:**
   ```bash
   git push heroku main
   ```

7. **Seu site estará em:** `https://seu-app-name.herokuapp.com`

---

### ✅ Opção 3: Railway.app

**Vantagens:**
- Muito fácil de usar
- Suporte a múltiplas linguagens
- Deploy automático

**Passos:**

1. **Acesse [railway.app](https://railway.app)**

2. **Clique em "Start a New Project"**

3. **Selecione "Deploy from GitHub"**

4. **Conecte sua conta GitHub e selecione o repositório**

5. **Railway detectará automaticamente e fará o deploy**

6. **Seu site estará em:** `https://seu-projeto-randomid.railway.app`

---

### ✅ Opção 4: DigitalOcean App Platform

**Vantagens:**
- Controle total
- Preço fixo e previsível
- Suporte profissional

**Passos:**

1. **Crie uma conta em [digitalocean.com](https://digitalocean.com)**

2. **Vá para "Apps" e clique em "Create App"**

3. **Conecte seu repositório GitHub**

4. **Configure as variáveis de ambiente**

5. **Clique em "Deploy"**

---

## 🔒 Configuração de Domínio Personalizado

Após fazer o deploy, você pode usar um domínio personalizado:

### Para Vercel:
1. Vá para "Settings" → "Domains"
2. Adicione seu domínio
3. Configure os registros DNS conforme indicado

### Para Heroku:
1. Vá para "Settings" → "Domains"
2. Adicione seu domínio
3. Configure o DNS apontando para Heroku

### Para Railway:
1. Vá para "Settings" → "Custom Domain"
2. Adicione seu domínio
3. Configure o DNS

---

## 📊 Monitoramento e Manutenção

### Logs
```bash
# Vercel
vercel logs

# Heroku
heroku logs --tail

# Railway
railway logs
```

### Atualizar o código
```bash
git add .
git commit -m "Sua mensagem"
git push origin main
# O deploy será automático!
```

---

## 🔐 Segurança em Produção

1. **Altere a SESSION_SECRET:**
   ```bash
   # Gere um valor seguro
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

2. **Configure HTTPS:** ✅ Automático em todas as plataformas

3. **Backup de dados:** Configure backups automáticos

4. **Monitoramento:** Configure alertas para erros

---

## 💾 Backup de Dados

Os dados estão em arquivos JSON. Para fazer backup:

```bash
# Copie os arquivos de store
cp *-store.json /caminho/backup/
```

Ou configure backup automático na plataforma de deploy.

---

## 📞 Suporte

Para dúvidas específicas de cada plataforma:
- **Vercel:** [vercel.com/docs](https://vercel.com/docs)
- **Heroku:** [devcenter.heroku.com](https://devcenter.heroku.com)
- **Railway:** [railway.app/docs](https://railway.app/docs)

---

**Versão:** 1.0  
**Última atualização:** Março 2025
