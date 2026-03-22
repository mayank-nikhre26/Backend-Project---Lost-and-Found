import { DataTypes } from "sequelize";
import sequelize from "../dbconfig/dbconfig.js";

const Item = sequelize.define("item", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    title: {
        type: DataTypes.STRING,
        allowNull: false
    },

    description: {
        type: DataTypes.STRING
    },

    type: {
        type: DataTypes.ENUM("lost", "found")
    },

    location: {
        type: DataTypes.STRING
    },

    user_id: {
        type: DataTypes.INTEGER
    }

});

export default Item;