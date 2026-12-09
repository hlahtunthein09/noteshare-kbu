// Requires @oai/artifact-tool from the bundled runtime, not an app dependency.
// Set NOTESHARE_RUNTIME_NODE_MODULES to that runtime's node_modules directory.
import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const modules = process.env.NOTESHARE_RUNTIME_NODE_MODULES;
if (!modules) throw new Error("Set NOTESHARE_RUNTIME_NODE_MODULES to the bundled runtime node_modules.");
const runtimeRequire = createRequire(path.join(modules, "fixture-loader.cjs"));
const { Workbook, SpreadsheetFile } = await import(pathToFileURL(runtimeRequire.resolve("@oai/artifact-tool")).href);
const book = Workbook.create();
const sheet = book.worksheets.add("Practice");
sheet.showGridLines = false;
sheet.getRange("A1:E11").format.font = { name: "Helvetica Neue", size: 10 };
sheet.getRange("A1:E11").format.verticalAlignment = "center";
sheet.getRange("A:A").format.columnWidth = 2.83203125;
sheet.getRange("B:B").format.columnWidth = 34;
sheet.getRange("C:D").format.columnWidth = 15;
sheet.getRange("B2:D2").merge();
sheet.getRange("B2").values = [["Multiplication practice"]];
sheet.getRange("B2:D2").format.font = { name: "Helvetica Neue", size: 14, bold: true };
sheet.getRange("B2:D2").format.borders = { bottom: { style: "thin", color: "#D9D9D9" } };
sheet.getRange("B3").values = [["Practice"]];
sheet.getRange("B5:D5").merge();
sheet.getRange("B5").values = [["Fictional NoteShare demo. Not official KBU material."]];
sheet.getRange("B6:D6").values = [["Item", "Unit price", "Quantity"]];
sheet.getRange("B6:D6").format.fill = "#F2F2F2";
sheet.getRange("B6:D6").format.horizontalAlignment = "center";
sheet.getRange("B7:D7").values = [["Practice example", 12, 3]];
sheet.getRange("B8").values = [["Total"]];
sheet.getRange("C8").formulas = [["=C7*D7"]];
sheet.getRange("C7:D8").format.horizontalAlignment = "right";
sheet.getRange("C7:D8").setNumberFormat("0");
sheet.getRange("B10:D10").merge();
sheet.getRange("B10").values = [["CC0 1.0. Created entirely by the demo team."]];
sheet.getRange("B6:D8").format.rowHeight = 14;
const out = path.join(root, "fixtures", "originals");
await fs.mkdir(out, { recursive: true });
await (await SpreadsheetFile.exportXlsx(book)).save(path.join(out, "multiplication-practice.xlsx"));
console.log((await book.inspect({ kind: "region", sheetId: "Practice", range: "B6:D8", maxChars: 1200 })).ndjson);
// Local rendering evidence only; never a separate published preview or derivative.
const preview = await book.render({ sheetName: "Practice", range: "A1:E11", scale: 1.5, format: "png" });
await fs.writeFile(path.join(os.tmpdir(), "noteshare-fixture-sheet.png"), new Uint8Array(await preview.arrayBuffer()));
console.log("XLSX original exported; local inspection image saved in temporary storage.");
