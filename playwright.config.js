import {defineConfig} from '@playwright/test';
import fs from 'node:fs';
const chrome='C:/Program Files/Google/Chrome/Application/chrome.exe';
const executablePath=process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH||(fs.existsSync(chrome)?chrome:undefined);
export default defineConfig({testDir:'./tests',timeout:30000,workers:1,reporter:'list',use:{baseURL:'http://127.0.0.1:5173',headless:true,launchOptions:{executablePath},reducedMotion:'reduce'},webServer:{command:'npm run dev',url:'http://127.0.0.1:5173',reuseExistingServer:!process.env.CI,timeout:60000},outputDir:'test-results'});
