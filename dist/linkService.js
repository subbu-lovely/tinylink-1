"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createLink = createLink;
exports.visitLink = visitLink;
exports.listLinks = listLinks;
const nanoid_1 = require("nanoid");
const prisma_config_1 = require("./prisma.config");
// Create a short link
async function createLink(longUrl) {
    const code = (0, nanoid_1.nanoid)(8); // 8-char unique short code
    const link = await prisma_config_1.prisma.link.create({
        data: {
            code,
            url: longUrl, // matches schema
        },
    });
    return link;
}
// Visit link and increment clicks
async function visitLink(code) {
    const link = await prisma_config_1.prisma.link.update({
        where: { code },
        data: {
            clicks: { increment: 1 },
            lastClicked: new Date(),
        },
    });
    return link.url;
}
// List all links
async function listLinks() {
    return prisma_config_1.prisma.link.findMany({
        orderBy: { createdAt: "desc" },
    });
}
