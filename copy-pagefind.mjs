// Cross-platform stand-in for the previous `cp -r dist/pagefind public/`
// build step: cmd.exe, the shell npm/pnpm runs scripts with on Windows,
// has no `cp`, so the full build used to fail there. Keeping the index in
// public/ lets `astro dev` and subsequent builds serve it.
import { cpSync, rmSync } from "node:fs";

// Copy a fresh index each build. Removing the destination first avoids
// leaving stale fragment/index files from earlier builds behind.
rmSync("public/pagefind", { recursive: true, force: true });
cpSync("dist/pagefind", "public/pagefind", { recursive: true });
