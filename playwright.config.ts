import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir:"./tests/e2e",
  fullyParallel:true,
  timeout:60_000,
  forbidOnly:Boolean(process.env.CI),
  retries:process.env.CI?2:0,
  workers:2,
  reporter:[["list"],["html",{open:"never"}]],
  use:{baseURL:"http://127.0.0.1:3200",trace:"retain-on-failure",screenshot:"only-on-failure",video:"retain-on-failure"},
  projects:[{name:"chromium",use:{...devices["Desktop Chrome"]}}],
  webServer:{command:"PORT=3200 npm run start",url:"http://127.0.0.1:3200",reuseExistingServer:false,timeout:120000,env:{NEXT_DIST_DIR:process.env.NEXT_DIST_DIR??".next"}},
});
