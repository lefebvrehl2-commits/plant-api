const express = require("express");
const path = require("path");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, "..", "public")));

const plantsRouter = require("../routes/plants");
const categoriesRouter = require("../routes/categories");

app.use("/plants", plantsRouter);
app.use("/categories", categoriesRouter);

app.use((req, res) => {
    res.status(404).json({ error: "Route non trouvée" });
});

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Serveur lancé sur http://localhost:${PORT}`);
});
