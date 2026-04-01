const { Model, DataTypes } = require('sequelize');

//Modelo de imagem de produto que armazena as imagens associadas a cada produto, permitindo a exibição visual dos produtos na loja.
class ProductImage extends Model {
  static init(sequelize) {
    super.init({
      enabled: { type: DataTypes.BOOLEAN, defaultValue: true },
      path: { type: DataTypes.STRING, allowNull: false },
    }, {
      sequelize,
      tableName: 'imagens_produtos',
    });
  }

  //Definição do relacionamento com o modelo de produto, indicando que cada imagem pertence a um produto específico.
  static associate(models) {
    this.belongsTo(models.Product, { foreignKey: 'product_id', as: 'product' });
  }
}

module.exports = ProductImage;
