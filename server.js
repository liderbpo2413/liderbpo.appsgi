const express = require('express');
const fs = require('fs');
const path = require('path');
const session = require('express-session');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static('public'));
app.use(session({
    secret: 'lider-bpo-secret',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false }
}));

// Middleware de autenticação
const requireAuth = (req, res, next) => {
    if (req.session.user) {
        next();
    } else {
        res.status(401).json({ error: 'Não autorizado' });
    }
};

// Rotas Públicas
app.get('/check-auth', (req, res) => {
    if (req.session.user) {
        res.json({ authenticated: true, user: req.session.user });
    } else {
        res.status(401).json({ authenticated: false });
    }
});

app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    const users = JSON.parse(fs.readFileSync(path.join(__dirname, 'usuarios-store.json'), 'utf-8')).usuarios;
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        req.session.user = user;
        res.json({ success: true, user });
    } else {
        res.status(401).json({ success: false, message: 'Credenciais inválidas' });
    }
});

// Rotas de Dados Pessoais
app.get('/api/dados-pessoais', (req, res) => {
    const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'dados-pessoais-store.json'), 'utf-8'));
    res.json(data);
});

app.post('/api/dados-pessoais', requireAuth, (req, res) => {
    const storePath = path.join(__dirname, 'dados-pessoais-store.json');
    const data = JSON.parse(fs.readFileSync(storePath, 'utf-8'));
    const newItem = { ...req.body, id: Date.now() };
    data.dados_pessoais.push(newItem);
    data.auditoria_dados.push({
        id: Date.now(),
        data: new Date().toISOString(),
        usuario: req.session.user.nome,
        acao: 'Criação',
        descricao: `Registro #${newItem.id} criado.`
    });
    fs.writeFileSync(storePath, JSON.stringify(data, null, 2));
    res.json(newItem);
});

app.put('/api/dados-pessoais/:id', requireAuth, (req, res) => {
    const storePath = path.join(__dirname, 'dados-pessoais-store.json');
    const data = JSON.parse(fs.readFileSync(storePath, 'utf-8'));
    const index = data.dados_pessoais.findIndex(d => d.id == req.params.id);
    if (index !== -1) {
        data.dados_pessoais[index] = { ...data.dados_pessoais[index], ...req.body };
        data.auditoria_dados.push({
            id: Date.now(),
            data: new Date().toISOString(),
            usuario: req.session.user.nome,
            acao: 'Edição',
            descricao: `Registro #${req.params.id} editado.`
        });
        fs.writeFileSync(storePath, JSON.stringify(data, null, 2));
        res.json(data.dados_pessoais[index]);
    } else {
        res.status(404).send('Não encontrado');
    }
});

// Rotas de Objetivos
app.get('/api/objetivos', (req, res) => {
    const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'objetivos-store.json'), 'utf-8'));
    res.json(data);
});

app.post('/api/objetivos', requireAuth, (req, res) => {
    const storePath = path.join(__dirname, 'objetivos-store.json');
    const data = JSON.parse(fs.readFileSync(storePath, 'utf-8'));
    const newItem = { ...req.body, id: Date.now() };
    data.objetivos.push(newItem);
    fs.writeFileSync(storePath, JSON.stringify(data, null, 2));
    res.json(newItem);
});

app.put('/api/objetivos/:id', requireAuth, (req, res) => {
    const storePath = path.join(__dirname, 'objetivos-store.json');
    const data = JSON.parse(fs.readFileSync(storePath, 'utf-8'));
    const index = data.objetivos.findIndex(o => o.id == req.params.id);
    if (index !== -1) {
        data.objetivos[index] = { ...data.objetivos[index], ...req.body };
        fs.writeFileSync(storePath, JSON.stringify(data, null, 2));
        res.json(data.objetivos[index]);
    } else {
        res.status(404).send('Não encontrado');
    }
});

app.delete('/api/objetivos/:id', requireAuth, (req, res) => {
    const storePath = path.join(__dirname, 'objetivos-store.json');
    const data = JSON.parse(fs.readFileSync(storePath, 'utf-8'));
    data.objetivos = data.objetivos.filter(o => o.id != req.params.id);
    fs.writeFileSync(storePath, JSON.stringify(data, null, 2));
    res.json({ success: true });
});

// Outras rotas (simplificadas para o exemplo)
app.get('/api/usuarios', (req, res) => {
    const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'usuarios-store.json'), 'utf-8'));
    res.json(data);
});

app.get('/api/home', (req, res) => {
    const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'home-store.json'), 'utf-8'));
    res.json(data);
});

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});
