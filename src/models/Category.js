const { Model, DataTypes } = require('sequelize');

//Modelo de categoria que faz a ligação entre produtos e categorias, além de permitir a criação de categorias para organização dos produtos. 
class Category extends Model {

  //Definição dos campos da tabela categorias
  static init(sequelize) {

    //Campos: nome, slug (identificador único para URLs) e use_in_menu (indica se a categoria deve aparecer no menu de navegação)
    super.init({
      nome: { type: DataTypes.STRING, allowNull: false },
      slug: { type: DataTypes.STRING, allowNull: false, unique: true },
      use_in_menu: { type: DataTypes.BOOLEAN, defaultValue: false },
    }, {
      sequelize,
      tableName: 'categorias',
    });
  }

  //Relacionamento muitos-para-muitos com produtos
  static associate(models) {
    this.belongsToMany(models.Product, { foreignKey: 'category_id', through: 'produtos_categorias', as: 'products' });
  }
}

module.exports = Category;
