import { defineRailway, github, project, service } from "railway/iac";
// This repository manages only its own resources in the environment. Other
// repositories export their own partial name.
// See https://docs.railway.com/infrastructure-as-code#multi-repo-projects
export const partial = "beanie";
export default defineRailway(() => {
  const beanie = service("beanie", {
    source: github("pratikpatel74/beanie", { branch: "main", checkSuites: false }),
    build: { buildCommand: "npm run build && cd server && npm install", buildEnvironment: "V3", builder: "NIXPACKS" },
    start: "cd server && NODE_ENV=production node src/index.js",
    healthcheck: "/health",
    replicas: { "sfo": 1 },
    domains: [{ domain: "play.playbeanie.com", port: 3001 }],
  });

  return project("scintillating-luck", {
    variables: { managed: false },
    resources: [beanie],
  });
});
