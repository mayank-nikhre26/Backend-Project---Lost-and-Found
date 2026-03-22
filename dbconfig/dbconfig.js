import { Sequelize } from "sequelize";

const sequelize = new Sequelize("lost_found_db", "root", "root", {
    host: "localhost",
    dialect: "mysql"
});
export default sequelize