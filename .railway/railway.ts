import { defineRailway, project, service } from "railway/iac";
// This repository manages only its own resources in the environment. Other
// repositories export their own partial name.
// See https://docs.railway.com/infrastructure-as-code#multi-repo-projects
export const partial = "scraper";
export default defineRailway(() => {
  const scraper = service("scraper", {
    build: { buildEnvironment: "V3", builder: "RAILPACK" },
    start: "npm start -- trigger",
    replicas: { "europe-west4-drams3a": 1 },
    deploy: { cronSchedule: "*/30 * * * *", restartPolicyType: "NEVER" },
  });

  return project("rio-victoria", {
    variables: { managed: false },
    resources: [scraper],
  });
});
