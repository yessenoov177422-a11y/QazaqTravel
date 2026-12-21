// Run once: node add-photos.js
// Downloads a photo from Wikimedia Commons for every card
require("dotenv").config();
const fs = require("fs");
const { Pool } = require("pg");
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const headers = { "User-Agent": "QazaqTravelStudentProject/1.0" };

async function findPhoto(name) {
  const params = new URLSearchParams({
    action: "query", format: "json", generator: "search", gsrnamespace: "6",
    gsrsearch: `${name} Kazakhstan filetype:bitmap`, gsrlimit: "1",
    prop: "imageinfo", iiprop: "url", iiurlwidth: "960"
  });
  const response = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, { headers });
  const data = await response.json();
  return data.query ? Object.values(data.query.pages)[0].imageinfo[0] : null;
}

async function main() {
  const { rows } = await pool.query("SELECT id, name FROM destinations ORDER BY id");
  let seed = fs.readFileSync("database/seed.sql", "utf8");
  const credits = [];
  for (const row of rows) {
    try {
      const photo = await findPhoto(row.name);
      if (!photo) { console.log("Not found:", row.name); continue; }
      const file = await fetch(photo.thumburl, { headers });
      if (!file.ok) throw new Error(`status ${file.status}`);
      const path = `images/${row.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.jpg`;
      fs.writeFileSync(`public/${path}`, Buffer.from(await file.arrayBuffer()));
      await pool.query("UPDATE destinations SET image = $1 WHERE id = $2", [path, row.id]);
      seed = seed.split("\n").map((line) => line.startsWith(`('${row.name}',`)
        ? line.replace(/'[^']*'\)([,;])$/, `'${path}')$1`) : line).join("\n");
      credits.push(`- ${row.name}: ${photo.descriptionurl}`);
      console.log("OK:", row.name);
    } catch (error) {
      console.error(row.name, error.message);
    }
    await new Promise((done) => setTimeout(done, 1000));
  }
  fs.writeFileSync("database/seed.sql", seed);
  fs.writeFileSync("public/images/CREDITS.md", `# Photos from Wikimedia Commons\n${credits.join("\n")}\n`);
  await pool.end();
}

main();
