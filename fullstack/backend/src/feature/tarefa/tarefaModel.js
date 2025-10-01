import { DataTypes } from "sequelize";
import { conn } from "../../config/sequelize.js";

export const tarefaModel = conn.define(
  "tarefas",
  {
    titulo:{
      type: DataTypes.STRING,
      allowNull: false
    },
  descricao:{
      type: DataTypes.STRING,
      allowNull: false
    },
    data_prazo:{
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    statys:{
      type: DataTypes.BOOLEAN,
      allowNull: false
    }
  },
  {
    tableName: "tarefas",
    timestamps: true,
    createdAt: "create_at",
    updatedAt: "updated_at"
  }
)
