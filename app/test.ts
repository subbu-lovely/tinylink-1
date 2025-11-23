import { createLink, listLinks, visitLink } from "./linkService";

async function test() {
  // Create a new short link
  const link = await createLink("https://example.com");
  console.log("Created Link:", link);

  // List all links
  const allLinks = await listLinks();
  console.log("All Links:", allLinks);

  // Visit a link (increment clicks)
  const url = await visitLink(link.code);
  console.log("Visited URL:", url);
}

test();
