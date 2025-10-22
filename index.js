const { cadastrarUsuario } = require('./controllers/userController');

const req = {
  nome: "Millena Rocha",
  email: "millena@example.com",
  senha: "123456"
};

const resposta = cadastrarUsuario(req);

console.log(resposta);
