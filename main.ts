import fs from "fs"
const n=fs.readdirSync("/input")[0]
fs.writeFileSync("/output/"+n.slice(0,-2)+"out",fs.readFileSync("/input/"+n).map(b=>((b|32)-97)>>>0<26?b^32:b))
