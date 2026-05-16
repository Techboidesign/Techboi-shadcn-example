import type { NextConfig } from "next"
import path from "node:path"
import { fileURLToPath } from "node:url"

/** Resolves Turbopack “inferred workspace root” issues (e.g. unicode paths). */
const projectRoot = path.dirname(fileURLToPath(import.meta.url))

const nextConfig: NextConfig = {
  turbopack: {
    root: projectRoot,
  },
}

export default nextConfig
