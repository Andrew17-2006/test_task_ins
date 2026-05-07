import { DataTypes, Model } from "sequelize";

import { sequelize } from "../config/db";
import { User } from "./user.model";

export class Task extends Model {
  declare id: number;
  declare title: string;
  declare description: string;
  declare status: string;
  declare userId: number;
}

Task.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    status: {
      type: DataTypes.ENUM(
        "todo",
        "in_progress",
        "done"
      ),
      defaultValue: "todo",
    },
  },
  {
    sequelize,
    modelName: "Task",
  }
);

User.hasMany(Task, {
  foreignKey: "userId",
});

Task.belongsTo(User, {
  foreignKey: "userId",
});