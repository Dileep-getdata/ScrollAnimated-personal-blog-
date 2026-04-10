import fs from 'fs';
import path from 'path';

const publicDir = path.join(process.cwd(), 'public');
const folders = ['runWay', 'runWayToGarage', 'GarageToHome', 'livingRoomToBedRoom'];

const getFiles = (dir) => {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter(file => file.endsWith('.png') || file.endsWith('.jpg') || file.endsWith('.jpeg'))
    .sort();
}

const manifest = [];

folders.forEach(folder => {
  const files = getFiles(path.join(publicDir, folder));
  files.forEach(file => {
    manifest.push(`/${folder}/${file}`);
  });
});

fs.writeFileSync(path.join(process.cwd(), 'src', 'imageManifest.js'), `export const imageManifest = ${JSON.stringify(manifest, null, 2)};`);
console.log('Manifest created with', manifest.length, 'images.');
