import Claim from "../models/claim.model.js";

export const createClaim = async(req, res) => {
    try {
        const { item_id } = req.body;

        const claim = await Claim.create({
            item_id,
            user_id: req.user.id,
            claim_date: new Date(),
            status: "pending"
        });

        res.status(201).json({ data: claim });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};