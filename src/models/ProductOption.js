const { Model, DataTypes } = require('sequelize');

//Modelo de opção de produto que armazena as opções disponíveis para cada produto, como variações de cor, tamanho ou outras características personalizáveis pelos clientes.
class ProductOption extends Model {
  static init(sequelize) {
    super.init({
      titulo: { type: DataTypes.STRING, allowNull: false },
      shape: { type: DataTypes.ENUM('quadrado', 'circulo'), defaultValue: 'quadrado' },
      radius: { type: DataTypes.STRING, defaultValue: '0' },
      type: { type: DataTypes.ENUM('texto', 'cor'), defaultValue: 'texto' },
      valores_do_produto: { type: DataTypes.JSON, allowNull: false },
    }, {
      sequelize,
      tableName: 'opcoes_produtos',
    });
  }

  //Definição do relacionamento com o modelo de produto, indicando que cada opção pertence a um produto específico.
  static associate(models) {
    this.belongsTo(models.Product, { foreignKey: 'product_id', as: 'product' });
  }
}

module.exports = ProductOption;
