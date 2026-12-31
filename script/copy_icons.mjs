// Copies the Font Awesome files the app uses into the Rails asset folder.
import { cpSync, mkdirSync } from "node:fs";

const from = "node_modules/@fortawesome/fontawesome-free";
const to = "app/assets/builds/fontawesome";

mkdirSync(`${to}/css`, { recursive: true });
cpSync(`${from}/css/all.min.css`, `${to}/css/all.min.css`);
cpSync(`${from}/webfonts`, `${to}/webfonts`, { recursive: true });
