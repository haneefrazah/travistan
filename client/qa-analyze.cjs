const fs = require('fs');
const s = fs.readFileSync('dist/index.html', 'utf8');
console.log('hasInter:', s.includes("'Inter'"));
console.log('hasLeague:', s.includes('League Spartan'));
console.log('hasPageWipe:', s.includes('.page-wipe'));
console.log('hasFontDisplay:', s.includes('--font-display'));
const m = s.match(/\.page-wipe\{[^}]*\}/);
console.log(m ? m[0] : 'page-wipe rule NOT in dist CSS');
