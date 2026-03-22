import User from "./user.model.js";
import Item from "./item.model.js";
import Report from "./report.model.js";
import Claim from "./claim.model.js";

const applyAssociations = () => {

    User.hasMany(Item, { foreignKey: "user_id" });
    Item.belongsTo(User, { foreignKey: "user_id" });

    Item.hasMany(Report, { foreignKey: "item_id" });
    Report.belongsTo(Item, { foreignKey: "item_id" });

    User.hasMany(Claim, { foreignKey: "user_id" });
    Claim.belongsTo(User, { foreignKey: "user_id" });

    Item.hasMany(Claim, { foreignKey: "item_id" });
    Claim.belongsTo(Item, { foreignKey: "item_id" });

};

export default applyAssociations;