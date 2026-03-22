import { DataTypes } from "sequelize";
import sequelize from "../dbconfig/dbconfig.js";

const Claim = sequelize.define("claim", {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    claim_date: DataTypes.DATE,
    status: DataTypes.STRING,
    verification_note: DataTypes.STRING
});

export default Claim;