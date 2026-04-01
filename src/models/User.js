const { Model, DataTypes } = require('sequelize');
const bcrypt = require('bcryptjs');

//Modelo de usuário que representa os clientes da loja, com campos para nome, sobrenome, email e senha, além de métodos para autenticação e segurança.
class User extends Model {
  static init(sequelize) {
    super.init({
      nome: { type: DataTypes.STRING, allowNull: false },
      sobrenome: { type: DataTypes.STRING, allowNull: false },
      email: { type: DataTypes.STRING, allowNull: false, unique: true },
      senha: { type: DataTypes.STRING, allowNull: false },
    }, {

      //Configurações do modelo, incluindo a conexão com o banco de dados, o nome da tabela e um hook para hash da senha antes de salvar o usuário no banco de dados.
      sequelize,
      tableName: 'usuarios',
      hooks: {
        //Hook que é executado antes de salvar um usuário, verificando se a senha foi alterada e, em caso afirmativo, realizando o hash da senha usando bcrypt para garantir a segurança dos dados do usuário.
        beforeSave: async (user) => {
          if (user.changed('senha')) {
            user.senha = await bcrypt.hash(user.senha, 10);
          }
        },
      },
    });
  }
}

module.exports = User;
 