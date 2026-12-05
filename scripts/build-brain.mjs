import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
const root=new URL('../',import.meta.url);
const read=p=>readFileSync(new URL(p,root),'utf8');
mkdirSync(new URL('generated/',root),{recursive:true});
writeFileSync(new URL('generated/brain.js',root),'// Adapted from snedea/flybrain, MIT. See upstream/flybrain/license.md\nexport function createBrain(random = Math.random) {\nconst Math = Object.create(globalThis.Math); Math.random = random;\n'+read('upstream/flybrain/js/constants.js')+'\n'+read('upstream/flybrain/js/connectome.js')+'\nBRAIN.setup(); return BRAIN;\n}\n');
