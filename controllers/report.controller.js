import Report from "../models/report.model.js";

export const createReport = async(req, res) => {
    try {
        const { item_id, report_type, description } = req.body;

        const report = await Report.create({
            item_id,
            report_type,
            description,
            date: new Date()
        });

        res.status(201).json({ data: report });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};