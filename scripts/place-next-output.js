const fs = require("fs");
const path = require("path");

const source = path.join(__dirname, "..", "web", ".next");
const target = path.join(__dirname, "..", ".next");

if (!fs.existsSync(path.join(source, "routes-manifest.json"))) {
  console.error("Next.js build output was not found at web/.next");
  process.exit(1);
}

fs.rmSync(target, { recursive: true, force: true });
fs.cpSync(source, target, {
  recursive: true,
  filter(src) {
    const relative = path.relative(source, src);
    return relative !== "cache" && !relative.startsWith(`cache${path.sep}`);
  },
});
