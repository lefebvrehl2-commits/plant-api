const express = require("express");
const router = express.Router();
const Joi = require("joi");
const db = require("../db");

// --- Validation Joi ---
const plantSchema = Joi.object({
    name: Joi.string().min(2).required(),
    species: Joi.string().min(2).required(),
    sunlight: Joi.string().min(2).required(),
    watering: Joi.string().min(2).required(),
    pet_friendly: Joi.boolean().required(),
    height_cm: Joi.number().integer().required(),
    category_id: Joi.number().integer().allow(null)
});

// --- GET /plants ---
router.get("/", async (req, res) => {
    try {
        const plants = await db("plants")
            .leftJoin("categories", "plants.category_id", "categories.id")
            .select("plants.*", "categories.label as category_label");

        res.json(plants);
    } catch (err) {
        res.status(500).json({ error: "Erreur lors de la récupération des plantes" });
    }
});

// --- GET /plants/:id ---
router.get("/:id", async (req, res) => {
    try {
        const plant = await db("plants")
            .leftJoin("categories", "plants.category_id", "categories.id")
            .select("plants.*", "categories.label as category_label")
            .where("plants.id", req.params.id)
            .first();

        if (!plant) return res.status(404).json({ error: "Plante introuvable" });

        res.json(plant);
    } catch (err) {
        res.status(500).json({ error: "Erreur lors de la récupération de la plante" });
    }
});

// --- POST /plants ---
router.post("/", async (req, res) => {
    const { error } = plantSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    try {
        const [id] = await db("plants").insert(req.body);
        res.json({ id, ...req.body });
    } catch (err) {
        res.status(500).json({ error: "Erreur lors de l'ajout de la plante" });
    }
});

// --- PUT /plants/:id ---
router.put("/:id", async (req, res) => {
    const { error } = plantSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    try {
        const updated = await db("plants")
            .where("id", req.params.id)
            .update(req.body);

        if (!updated) return res.status(404).json({ error: "Plante introuvable" });

        res.json({ id: req.params.id, ...req.body });
    } catch (err) {
        res.status(500).json({ error: "Erreur lors de la modification de la plante" });
    }
});

// --- DELETE /plants/:id ---
router.delete("/:id", async (req, res) => {
    try {
        const deleted = await db("plants")
            .where("id", req.params.id)
            .del();

        if (!deleted) return res.status(404).json({ error: "Plante introuvable" });

        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: "Erreur lors de la suppression de la plante" });
    }
});

module.exports = router;
