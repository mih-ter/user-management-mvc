const User = require('../models/userModel');
const { showUser } = require('../views/userView');

function cadastrarUsuario(req) {
  const { nome, email, senha } = req;
  const novoUsuario = new User(nome, email, senha);
  return showUser(novoUsuario);
}

module.exports = { cadastrarUsuario };
