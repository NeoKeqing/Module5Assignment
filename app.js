import express from "express";
import { getStockStatus } from "./helpers.js";

const app = express();

//catalog of items
const items = [
    { id: 1, name: "Keyboard", quantity: 5 },
    { id: 2, name: "Mouse", quantity: 0 }
];

app.get("/api/items/:id", (req, res) => {
    const id = Number(req.params.id);
    const item = items.find(item => item.id === id);

    if (!item) {
        return res.status(404).json({
            error: "Item not found"
        });
    }

    return res.status(200).json({
        ...item,
        status: getStockStatus(item.quantity)
    });
});

export default app;