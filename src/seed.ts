// Seeding a child session file before pi starts, for `session-mode: lineage-only`:
// a header only, with `parentSession` pointing at the orchestrator. Nothing from the
// parent's conversation is copied — children always start with a fresh context.
// The entry shapes are pi's version-3 session format (see docs/session-format.md);
// the approach is from pi-interactive-subagents (MIT, HazAT).
import { randomUUID } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export function seedChildSession(p: {
  mode: "lineage-only";
  parentSessionFile: string;
  childSessionFile: string;
  childCwd: string;
}): void {
  const header = {
    type: "session",
    version: 3,
    id: randomUUID(),
    timestamp: new Date().toISOString(),
    cwd: p.childCwd,
    parentSession: p.parentSessionFile,
  };
  mkdirSync(dirname(p.childSessionFile), { recursive: true });
  writeFileSync(p.childSessionFile, JSON.stringify(header) + "\n", "utf8");
}

/** Canonical session UUID from the header line (the filename's id is not always it). */
export function getSessionId(sessionFile: string): string | null {
  try {
    const first = readFileSync(sessionFile, "utf8").split("\n").find((l) => l.trim());
    const id = first ? JSON.parse(first).id : null;
    return typeof id === "string" && id ? id : null;
  } catch {
    return null;
  }
}

/** Number of non-blank lines currently in a session file (0 if missing). */
export function countLines(sessionFile: string): number {
  try {
    return readFileSync(sessionFile, "utf8").split("\n").filter((l) => l.trim()).length;
  } catch {
    return 0;
  }
}
