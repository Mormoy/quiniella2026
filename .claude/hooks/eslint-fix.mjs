// Reads Claude Code hook stdin JSON, runs `npx eslint --fix` on the edited
// file if it's TypeScript. Silent on success; never throws back to the hook.
import { spawnSync } from "node:child_process";

let raw = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => (raw += chunk));
process.stdin.on("end", () => {
  try {
    const payload = JSON.parse(raw);
    const file =
      payload?.tool_input?.file_path ||
      payload?.tool_response?.filePath ||
      "";
    if (!/\.(ts|tsx)$/.test(file)) return;
    const npxBin = process.platform === "win32" ? "npx.cmd" : "npx";
    spawnSync(npxBin, ["--no-install", "eslint", "--fix", file], {
      stdio: "ignore",
    });
  } catch {
    // Swallow — hooks must not block the model on parse failures.
  }
});
