"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const linkService_1 = require("./linkService");
const app = (0, express_1.default)();
app.use(express_1.default.json());
// Serve frontend
app.use(express_1.default.static(path_1.default.join(__dirname, "frontend")));
// API routes
app.post("/links", async (req, res) => {
    const { longUrl } = req.body;
    const link = await (0, linkService_1.createLink)(longUrl);
    res.json(link);
});
app.get("/links", async (req, res) => {
    const links = await (0, linkService_1.listLinks)();
    res.json(links);
});
// Redirect short link
app.get("/:shortCode", async (req, res) => {
    const { shortCode } = req.params;
    try {
        const longUrl = await (0, linkService_1.visitLink)(shortCode);
        res.redirect(longUrl);
    }
    catch {
        res.status(404).send("Link not found");
    }
});
app.listen(4000, () => console.log("Server running on http://localhost:4000"));
