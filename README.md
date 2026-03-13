# 🎯 Sistema de Gestão Integrado - Líder BPO

**SGI (ISO 9001 | ISO 27001 | ISO 27701)**

Um sistema completo de gestão integrada para conformidade com as normas ISO 9001 (Qualidade), ISO 27001 (Segurança da Informação) e ISO 27701 (Privacidade de Dados).

---

## 📋 Funcionalidades

- **Dashboard:** Visão geral e estatísticas do SGI
- **Não Conformidades:** Gestão de desvios e planos de ação
- **Riscos & Oportunidades:** Análise estratégica integrada
- **Gestão de Riscos:** Detalhamento técnico (Cálculo e Tratamento)
- **Gestão de Ativos:** Inventário de 751+ itens de TI
- **Dados Pessoais:** Inventário de 61+ registros (LGPD/GDPR)
- **SOA - Auditoria ISO:** Declaração de Aplicabilidade dos controles
- **Políticas e Procedimentos:** Repositório de documentos com upload
- **Contexto Estratégico:** Análise SWOT e Partes Interessadas
- **Definição de Processos:** Mapeamento de processos
- **Objetivos do Sistema:** Metas e indicadores estratégicos
- **Gestão de Mudanças:** Controle de alterações
- **Gestão de Usuários:** Controle de acesso (RBAC) com senhas
- **Gestão de Incidentes:** Registro de incidentes de segurança
- **Auditoria Interna:** Planejamento e execução

---

## 🚀 Instalação Local

### Pré-requisitos
- Node.js 14+ instalado
- npm ou yarn

### Passos

1. **Clone ou extraia o projeto:**
   ```bash
   unzip nc-system-lider-v11-final.zip
   cd nc-system-work
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente:**
   ```bash
   cp .env.example .env
   # Edite .env conforme necessário
   ```

4. **Inicie o servidor:**
   ```bash
   npm start
   ```

5. **Acesse o sistema:**
   - Abra o navegador em `http://localhost:3000`
   - **Usuário:** `marcos.dias@liderbpo.com.br`
   - **Senha:** `Lider@2413`

---

## 🌐 Deploy Permanente

### Opção 1: Vercel (Recomendado)

1. **Crie uma conta em [vercel.com](https://vercel.com)**
2. **Conecte seu repositório Git (GitHub/GitLab)**
3. **Clique em "Deploy"**
4. **Configure as variáveis de ambiente no painel da Vercel**

```bash
# Ou via CLI:
npm i -g vercel
vercel
```

### Opção 2: Heroku

1. **Crie uma conta em [heroku.com](https://heroku.com)**
2. **Instale o Heroku CLI:**
   ```bash
   npm install -g heroku
   ```

3. **Faça o deploy:**
   ```bash
   heroku login
   heroku create seu-app-name
   git push heroku main
   ```

### Opção 3: Railway.app

1. **Acesse [railway.app](https://railway.app)**
2. **Conecte seu repositório GitHub**
3. **Railway detectará automaticamente e fará o deploy**

---

## 🔐 Segurança

- **Autenticação:** Sistema de login com email e senha
- **Sessões:** Gerenciadas via express-session
- **Dados:** Armazenados em JSON (para produção, considere usar um banco de dados como MongoDB)
- **HTTPS:** Ativado automaticamente em plataformas de deploy

---

## 📊 Estrutura de Dados

O sistema usa arquivos JSON para armazenamento:

- `usuarios-store.json` - Usuários e grupos de acesso
- `politicas-store.json` - Políticas e procedimentos
- `riscos-store.json` - Matriz de riscos
- `ativos-store.json` - Inventário de ativos (751+ itens)
- `dados-pessoais-store.json` - Inventário de dados pessoais (61+ itens)
- `objetivos-store.json` - Objetivos estratégicos
- `mudancas-store.json` - Gestão de mudanças
- `incidentes-store.json` - Gestão de incidentes
- `auditoria-interna-store.json` - Auditoria interna

---

## 🛠️ Desenvolvimento

### Estrutura do Projeto

```
nc-system-work/
├── public/
│   ├── index.html          # Página inicial
│   ├── login.html          # Página de login
│   ├── dashboard.html      # Dashboard
│   ├── usuarios.html       # Gestão de usuários
│   ├── politicas.html      # Políticas e procedimentos
│   ├── riscos.html         # Riscos e oportunidades
│   ├── ativos.html         # Gestão de ativos
│   ├── dados-pessoais.html # Dados pessoais
│   ├── styles.css          # Estilos globais
│   └── *.js                # Scripts de cada módulo
├── server.js               # Servidor Express
├── package.json            # Dependências
├── .env                    # Variáveis de ambiente
├── vercel.json             # Configuração Vercel
└── Procfile                # Configuração Heroku
```

---

## 📝 Licença

Desenvolvido para Líder BPO - Sistema de Gestão Integrado

---

**Versão:** 11.0  
**Última atualização:** Março 2025  
**Status:** ✅ Pronto para Produção
