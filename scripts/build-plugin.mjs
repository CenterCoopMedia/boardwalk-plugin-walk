// Builds dist/plugin/ under the author guide's build contract (section 9): no network, no secret,
// and the same commit always gives the same files. This fixture has no embeds, so
// embeds/ is an empty folder.
import { cpSync, mkdirSync, rmSync } from "node:fs";

const out = "dist/plugin";
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync("boardwalk-plugin.json", `${out}/boardwalk-plugin.json`);
cpSync("schemas", `${out}/schemas`, { recursive: true });
cpSync("samples", `${out}/samples`, { recursive: true });
cpSync("screens", `${out}/screens`, { recursive: true });
mkdirSync(`${out}/embeds`);
console.log(`Built ${out}.`);
