import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const [x] = readdirSync('/input/');
writeFileSync('/output/' + x.slice(0, -2) + 'out', readFileSync('/input/' + x).map(x => x^32*((x|32)-97>>>0<26)));
