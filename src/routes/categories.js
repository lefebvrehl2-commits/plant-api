const express = require("express");
const router = express.Router();
const db = require("../db");

// --- GET /categories ---
router.get("/", async (req, res) => {
    try {
        const categories = await db("categories").select("*");
        res.json(categories);
    } catch (err) {
        res.status(500).json({ error: "Erreur lors de la récupération des catégories" });
    }
});

// --- GET /categories/:id/plants ---
router.get("/:id/plants", async (req, res) => {
    try {
        const category = await db("categories")
            .where("id", req.params.id)
            .first();

        if (!category) {
            return res.status(404).json({ error: "Catégorie introuvable" });
        }

        const plants = await db("plants")
            .where("category_id", req.params.id);

        res.json({ category, plants });
    } catch (err) {
        res.status(500).json({ error: "Erreur lors de la récupération des plantes de cette catégorie" });
    }
});

module.exports = router;
