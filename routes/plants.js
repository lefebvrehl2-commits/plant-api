const express = require("express");
const router = express.Router();
const db = require("../src/db");

// GET /plants (avec jointure)
router.get("/", async (req, res) => {
    const plants = await db("plants")
        .leftJoin("categories", "plants.category_id", "categories.id")
        .select(
            "plants.*",
            db.raw("categories.label AS category_label")
        );

    res.json(plants);
});

// GET /plants/:id
router.get("/:id", async (req, res) => {
    const plant = await db("plants")
        .leftJoin("categories", "plants.category_id", "categories.id")
        .select(
            "plants.*",
            db.raw("categories.label AS category_label")
        )
        .where("plants.id", req.params.id)
        .first();

    if (!plant) return res.status(404).json({ error: "Plante non trouvée" });

    res.json(plant);
});

// POST /plants
router.post("/", async (req, res) => {
    const [id] = await db("plants").insert(req.body);
    const newPlant = await db("plants").where({ id }).first();
    res.json(newPlant);
});

// DELETE /plants/:id
router.delete("/:id", async (req, res) => {
    await db("plants").where({ id: req.params.id }).del();
    res.json({ success: true });
});

module.exports = router;
