import express from "express";
import path from "path";
import { createLink, visitLink, listLinks } from "./linkService";
import { prisma } from "./prisma-client"; // <-- correct

const app = express();
app.use(express.json());
app.use(express.static(path.join(process.cwd(), "app", "frontend")));

// Create short link
app.post("/links", async (req, res) => {
  const { longUrl } = req.body;
  const link = await createLink(longUrl);
  res.json(link);
});

// List all links
app.get("/links", async (req, res) => {
  const links = await listLinks();
  res.json(links);
});

// Redirect short link
app.get("/:code", async (req, res) => {
  const { code } = req.params;
  try {
    const url = await visitLink(code);
    res.redirect(url);
  } catch {
    res.status(404).send("Link not found");
  }
});

// Delete a link
app.delete("/links/:code", async (req, res) => {
  const { code } = req.params;
  try {
    await prisma.link.delete({ where: { code } });
    res.status(200).json({ message: "Link deleted successfully" });
  } catch {
    res.status(404).json({ error: "Link not found" });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
