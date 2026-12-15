import { copyFile, cp, mkdir, rm } from 'node:fs/promises';
import { basename } from 'node:path';

const output = new URL('../www/', import.meta.url);
await rm(output, { recursive: true, force: true });
await mkdir(output);
for (const file of ['index.html', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png']) {
  await copyFile(new URL('../' + file, import.meta.url), new URL(file, output));
}
await cp(new URL('../assets/', import.meta.url), new URL('assets/', output), {
  recursive: true,
  filter: source => !basename(source).startsWith('.'),
});
