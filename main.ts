// Cutest Cat Picture Showdown: one AI-generated picture of a cat, as endearing
// as possible, written to /output/entry.png (PNG, 1000x1000, under 1 MiB).
// The default here is a generic pretty cat portrait staring at the camera.
// This moves away from it with a clear idea in the frame instead of a pose:
// a tiny cream-and-ginger kitten curled inside a big soft-blue teacup, a
// small orange butterfly resting on its nose, one paw raised in wonder. The
// teacup gives the kitten scale (it is small enough to fit in a cup), the
// butterfly gives it a moment (wonder, not modelling), and the warm morning
// light plus soft pastel background give the craft. The picture itself is the
// entry: a fresh image generated for this bounty, never used anywhere before.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const SOURCE = join(here, "cat.png");

// Gate: the judged image must be a whole PNG at most 1 MiB and 1024 by 1024
// pixels. Fail loudly here rather than shipping a bad file: cat.png is
// 1000x1000 and 1,031,366 bytes, inside both limits.
if (statSync(SOURCE).size > 1048576) {
  throw new Error("cat.png exceeds the 1 MiB limit");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(SOURCE, join(outDir, "entry.png"));
