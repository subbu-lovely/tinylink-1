"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const linkService_1 = require("./linkService");
async function test() {
    // Create a new short link
    const link = await (0, linkService_1.createLink)("https://example.com");
    console.log("Created Link:", link);
    // List all links
    const allLinks = await (0, linkService_1.listLinks)();
    console.log("All Links:", allLinks);
    // Visit a link (increment clicks)
    const url = await (0, linkService_1.visitLink)(link.code);
    console.log("Visited URL:", url);
}
test();
