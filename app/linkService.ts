
import { nanoid } from "nanoid";
import { prisma } from "./prisma-client"; // match the file name

// Create a short link
export async function createLink(longUrl: string) {
  const code = nanoid(8); // 8-char unique short code
  const link = await prisma.link.create({
    data: {
      code,
      url: longUrl,  // must match schema
    },
  });

  // Return a short URL along with the link data
  return {
    shortUrl: `http://localhost:4000/${link.code}`,
    ...link,
  };
}

// Visit link and increment clicks
export async function visitLink(code: string) {
  const link = await prisma.link.update({
    where: { code },
    data: {
      clicks: { increment: 1 },
      lastClicked: new Date(),
    },
  });
  return link.url;
}

// List all links
export async function listLinks() {
  return prisma.link.findMany({
    orderBy: { createdAt: "desc" },
  });
}
export async function deleteLink(code: string) {
  return prisma.link.delete({ where: { code } });
}
