const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '..', 'www', 'index.html');
if (!fs.existsSync(file)) throw new Error('Missing www/index.html');
const html = fs.readFileSync(file, 'utf8');
for (const token of ['<title>INSD STUDIO</title>', 'MADE BY YAKUZA DESIGNS', 'id=\"playBtn\"', 'id=\"mp4Btn\"', 'INSD-STUDIO-PROJECT', 'id=\"duplicateLayer\"']) {
  if (!html.includes(token)) throw new Error('Required INSD STUDIO feature missing: ' + token);
}
console.log('INSD STUDIO web assets and project tools verified.');
