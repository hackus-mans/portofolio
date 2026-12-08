import fs from "node:fs";
import path from "node:path";
import {createHash} from "node:crypto";
const baseline=new Map(fs.readFileSync("docs/public-legacy.sha256","utf8").trim().split("\n").map(line=>[line.slice(66),line.slice(0,64)]));
function walk(root){return fs.existsSync(root)?fs.readdirSync(root,{withFileTypes:true}).flatMap(e=>{const p=path.join(root,e.name);return e.isDirectory()?walk(p):[p]}):[];}
const edited=[...walk("src/content").filter(p=>p.endsWith(".md")),...walk("public/images")].filter(file=>{
 const data=fs.readFileSync(file);
 if (baseline.get(file)===createHash("sha256").update(data).digest("hex"))return false;
 if(file.startsWith("public/images/"))return true;
 const front=data.toString().split(/^---[ \t]*\r?$/m)[1]||"";
 return !/^editorialApproval:[ \t]+studio[ \t]*\r?$/m.test(front)||!/^status:[ \t]+published[ \t]*\r?$/m.test(front);
});
if(edited.length){console.error("Déploiement bloqué : "+edited.length+" fichier(s) éditorial(aux) ou média(s) sans validation du Studio.");process.exitCode=1;}
else console.log("Règle éditoriale respectée.");
