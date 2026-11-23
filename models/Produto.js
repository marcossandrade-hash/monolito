import { DataTypes } from "sequelize";
import { sequelize } from "../core/sequelize.js";

const Produto = sequelize.define("produto", {
  referencia: {
    type: DataTypes.TEXT(100),
    allowNull: false,
  },
  descricao: {
    type: DataTypes.TEXT(200),
    allowNull: false,
  },
  preco: {
    type: DataTypes.DOUBLE(100),
    allowNull: false,
  },
  estoque: {
    type: DataTypes.NUMBER(100),
    allowNull: false,
  },
});

export default Produto;
