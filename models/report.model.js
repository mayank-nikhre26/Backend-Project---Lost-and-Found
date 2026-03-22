import { DataTypes } from "sequelize";
import sequelize from "../dbconfig/dbconfig.js";

const Report = sequelize.define("report", {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    report_type: DataTypes.STRING,
    description: DataTypes.STRING,
    date: DataTypes.DATE
});

export default Report;