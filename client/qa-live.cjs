const fs = require('fs');
const s = fs.readFileSync('C:/Users/haneef/AppData/Local/Temp/opencode/live.html', 'utf8');
console.log('page-wipe:', s.includes('.page-wipe'));
console.log('font-display:', s.includes('--font-display'));
console.log('Inter:', s.includes("'Inter'"));
console.log('League:', s.includes('League Spartan'));
console.log('wipe keyframes:', s.includes('wipe{') || s.includes('@keyframes wipe'));
