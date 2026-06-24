const express = require("express");
const router = express.Router();
const db = require("../src/db");

// GET /categories
router.get("/", async (req, res) => {
    const categories = await db("categories").select("*");
    res.json(categories);
});

// ⚠️ IMPORTANT : cette route doit être AVANT /:id
router.get("/:id/plants", async (req, res) => {
    const categoryId = req.params.id;

    const category = await db("categories").where({ id: categoryId }).first();
    if (!category) {
        return res.status(404).json({ error: "Catégorie non trouvée" });
    }

    const plants = await db("plants")
        .where("category_id", categoryId)
        .select("*");

    res.json({
        category: category.label,
        plants
    });
});

// GET /categories/:id
router.get("/:id", async (req, res) => {
    const category = await db("categories").where({ id: req.params.id }).first();

    if (!category) {
        return res.status(404).json({ error: "Catégorie non trouvée" });
    }

    res.json(category);
});

module.exports = router;
