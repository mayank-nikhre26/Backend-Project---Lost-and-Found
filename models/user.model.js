import { DataTypes } from "sequelize";
import sequelize from "../dbconfig/dbconfig.js";

const User = sequelize.define("user", {

    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    name: {
        type: DataTypes.STRING,
        allowNull: false
    },

    email: {
        type: DataTypes.STRING,
        unique: true
    },

    password: {
        type: DataTypes.STRING
    }

});

export default User;