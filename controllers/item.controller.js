import Item from "../models/item.model.js";
export const CreateItem = async(req, res) => {
    try {
        const { title, description, type, location, } = req.body;
        const item = await Item.create({ title, description, type, location, user_id: 1 });
        res.status(201).json({ message: "Item created successfully", data: item });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const getAllItems = async(req, res) => {
    try {
        const items = await Item.findAll();

        res.status(200).json({
            data: items
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};
export const getItemsByType = async(req, res) => {
    try {
        const { type } = req.params;

        const items = await Item.findAll({
            where: { type }
        });

        res.status(200).json({
            data: items
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const deleteItem = async(req, res) => {
    try {
        const { id } = req.params;

        await Item.destroy({
            where: { id }
        });

        res.status(200).json({
            message: "Item deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};
export const updateItem = async(req, res) => {
    try {
        const { id } = req.params;
        const { title, description, type, location } = req.body;

        await Item.update({ title, description, type, location }, { where: { id } });

        res.status(200).json({
            message: "Item updated successfully"
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};