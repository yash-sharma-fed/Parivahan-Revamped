import { copyFile, cp, mkdir, rm } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const openNext = join(root, ".open-next");
const dist = join(root, "dist");
const server = join(dist, "server");
const client = join(dist, "client");

await rm(dist, { recursive: true, force: true });
await mkdir(server, { recursive: true });
await mkdir(client, { recursive: true });
await mkdir(join(dist, ".openai"), { recursive: true });

await cp(openNext, server, { recursive: true });
await copyFile(join(server, "worker.js"), join(server, "index.js"));
await cp(join(openNext, "assets"), client, { recursive: true });
await copyFile(join(root, ".openai", "hosting.json"), join(dist, ".openai", "hosting.json"));

console.log("Sites worker package created in dist/.");
