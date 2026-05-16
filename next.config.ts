import type { NextConfig } from "next";

const isPages = process.env.GITHUB_PAGES === "true";
const repoName = "petangel-clone-demo";

const nextConfig: NextConfig = {
  output: isPages ? "export" : "standalone",
  basePath: isPages ? `/${repoName}` : undefined,
  assetPrefix: isPages ? `/${repoName}/` : undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH: isPages ? `/${repoName}` : "",
  },
};

export default nextConfig;
