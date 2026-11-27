import 'dotenv/config';
import express from 'express';
import session from 'express-session';
import flash from 'connect-flash';
import web from './routes/web.js';
import api from './routes/api.js';

const app = express();

// Configuração EJS
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true })); // lê os dados enviados pelos formulários (req.body)
app.use(express.json()); // lê os dados enviados em JSON (req.body) pela API
app.set("view engine", "ejs");
app.set("views", ["./views"]);

// Sessão: necessária para guardar as mensagens flash entre o redirect e a próxima requisição
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
}));
app.use(flash());

// Este middleware precisa executar antes das rotas que renderizam os templates.
app.use(function(req, res, next) {
  // Disponibiliza as mensagens flash para todos os templates (são lidas uma única vez)
  res.locals.messages = {
    success: req.flash("success"),
    error: req.flash("error"),
  };

  res.locals.isActive = function(path) {
    return req.path === path ? "active" : "";
  }
  next();
});

// CORS: permite que o front-end React (Vite, porta 5173) chame a API a partir de outra origem.
// Outras origens podem ser liberadas no .env, separadas por vírgula: CORS_ORIGIN=http://localhost:5173,http://meusite.com
const origensPermitidas = (process.env.CORS_ORIGIN || 'http://localhost:5173,http://127.0.0.1:5173')
  .split(',').map(origem => origem.trim());

app.use('/api', function(req, res, next) {
  const origem = req.headers.origin;
  if (origensPermitidas.includes(origem)) {
    res.setHeader('Access-Control-Allow-Origin', origem);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }
  // O navegador envia uma requisição OPTIONS ("preflight") antes de PUT/DELETE e de POST com JSON.
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

app.use(web);
app.use('/api', api);

import { sequelize, createDatabase } from './core/sequelize.js';
createDatabase(sequelize);

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log("Server is running on port: http://localhost:" + PORT);
});
