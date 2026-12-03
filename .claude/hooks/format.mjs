// PostToolUse hook: formats the file Claude just edited (Edit / Write) with Prettier.
// Cross-platform (macOS, Windows, Linux): plain Node, no jq, no shell tricks.
// Never blocks Claude: on any problem it exits 0 and only logs to stderr.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectDir = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");

let input = "";
for await (const chunk of process.stdin) input += chunk;

try {
  const { tool_input: toolInput } = JSON.parse(input || "{}");
  const filePath = toolInput?.file_path;
  if (!filePath || !existsSync(filePath)) process.exit(0);

  const prettier = await import("prettier");
  const { ignored, inferredParser } = await prettier.getFileInfo(filePath, {
    ignorePath: join(projectDir, ".prettierignore"),
    resolveConfig: true,
  });
  if (ignored || !inferredParser) process.exit(0); // ignored or not a file Prettier knows

  const options = (await prettier.resolveConfig(filePath)) ?? {};
  const source = readFileSync(filePath, "utf8");
  const formatted = await prettier.format(source, {
    ...options,
    filepath: filePath,
  });
  if (formatted !== source) writeFileSync(filePath, formatted);
} catch (error) {
  console.error(`[format hook] Prettier skipped: ${error.message}`);
}
process.exit(0);
