const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

//Autenticação de usuário, geração de token JWT para acesso às rotas protegidas 
class AuthController {
  async generateToken(req, res) {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email e senha são obrigatórios.' });
    }
    
    const user = await User.findOne({ where: { email } });
    
    //Se o usuário não existir ou a senha for inválida, retorna um erro genérico para evitar dar pistas sobre qual informação está incorreta
    if (!user) {
      return res.status(400).json({ error: 'Credenciais inválidas.' });
    }
    
    if (!(await bcrypt.compare(password, user.senha))) {
      return res.status(400).json({ error: 'Credenciais inválidas.' });
    }
    
    //Gera um token JWT contendo o ID do usuário, usando uma chave secreta definida nas variáveis de ambiente e com um tempo de expiração também configurado
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN,
    });
    
    //Retorna o token JWT para o cliente, que deve incluí-lo no header Authorization das requisições subsequentes para acessar rotas protegidas
    return res.status(200).json({ token });
  }
}

module.exports = new AuthController();

