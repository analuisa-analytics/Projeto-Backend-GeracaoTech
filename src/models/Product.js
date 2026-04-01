const { Model, DataTypes } = require('sequelize');

//Modelo de produto que representa os produtos disponíveis na loja, com campos para nome, descrição, preço, estoque e outros detalhes.
class Product extends Model {
  static init(sequelize) {

    //Definição dos campos da tabela produtos
    super.init({
      //Campo para indicar se o produto está habilitado para venda
      enabled: { type: DataTypes.BOOLEAN, defaultValue: false },

      nome: { type: DataTypes.STRING, allowNull: false },
      slug: { type: DataTypes.STRING, allowNull: false, unique: true },
      stock: { type: DataTypes.INTEGER, defaultValue: 0 },
      description: { type: DataTypes.TEXT },
      preco: { type: DataTypes.FLOAT, allowNull: false },
      price_with_discount: { type: DataTypes.FLOAT, allowNull: false },
    }, {
      //Configurações do modelo, incluindo a conexão com o banco de dados e o nome da tabela
      sequelize,
      tableName: 'produtos',
    });
  }

  //Definição dos relacionamentos do modelo, incluindo imagens, opções e categorias associadas a cada produto
  static associate(models) {
    this.hasMany(models.ProductImage, { foreignKey: 'product_id', as: 'images' });
    this.hasMany(models.ProductOption, { foreignKey: 'product_id', as: 'options' });
    this.belongsToMany(models.Category, { foreignKey: 'product_id', through: 'produtos_categorias', as: 'categories' });
  }
}

module.exports = Product;
