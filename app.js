import express from "express";
import sequelize from "./dbconfig/dbconfig.js";

import User from "./models/user.model.js";
import Item from "./models/item.model.js";
import Report from "./models/report.model.js";
import Claim from "./models/claim.model.js";

import applyAssociations from "./models/association.model.js";

import userRoutes from "./routers/user.routes.js";
import itemRoutes from "./routers/item.routes.js";
import claimRoutes from "./routers/claim.routes.js";
import reportRoutes from "./routers/report.routes.js";

const app = express();

app.use(express.json());

applyAssociations();

app.use("/api/auth", userRoutes);
app.use("/api", itemRoutes);
app.use("/api", claimRoutes);
app.use("/api", reportRoutes);

sequelize.sync().then(() => {
    console.log("DB synced");
});

app.listen(3000, () => {
    console.log("Server running");
});