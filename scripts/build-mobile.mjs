import { copyFile, mkdir, rm } from 'node:fs/promises';

const output = new URL('../www/', import.meta.url);
await rm(output, { recursive: true, force: true });
await mkdir(output);
for (const file of ['index.html', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png']) {
  await copyFile(new URL('../' + file, import.meta.url), new URL(file, output));
}
