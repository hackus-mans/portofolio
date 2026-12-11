import fs from "node:fs";
import path from "node:path";
const root=path.resolve("dist");
const base="/portofolio/";
const required=[
 "index.html","projects/index.html",
 "projects/cybermind-x/index.html","projects/honeyshield/index.html",
 "projects/lumina-academy/index.html","projects/mcp-automation/index.html",
 "projects/labs-ctf/index.html","writeups/index.html","labs/index.html",
 "notes/index.html","roadmap/index.html",
 "ctf/index.html","homelab/index.html","certifications/index.html","contact/index.html"
];
const bad=[];
for(const route of ["journal","about","ctf/piece-jointe"]){
 if(fs.existsSync(path.join(root,route)))bad.push("Retired route is still present: "+route);
}
for(const rel of required){if(!fs.existsSync(path.join(root,rel)))bad.push("Route missing: "+rel)}
const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(v=>v.isDirectory()?walk(path.join(dir,v.name)):[path.join(dir,v.name)]);
const htmls=walk(root).filter(f=>f.endsWith(".html"));
for(const file of htmls){
 const relative=path.relative(root,file).split(path.sep).join("/");
 if(/^(writeups|ctf|homelab)\/.+\/index\.html$/.test(relative)){
   const markup=fs.readFileSync(file,"utf8");
   for(const marker of ["data-shade-image-viewer","data-image-expanded","data-image-close","data-image-next"]){
     if(!markup.includes(marker))bad.push(relative+": article screenshot viewer missing "+marker);
   }
 }
 const content=fs.readFileSync(file,"utf8");
 for(const [,uri] of content.matchAll(/\b(?:href|src)="([^"]+)"/g)){
  if(!uri.startsWith(base))continue;
  let rel=uri.slice(base.length).split(/[?#]/)[0];
  try{rel=decodeURIComponent(rel)}catch{}
  const local=path.join(root,rel.endsWith("/")||!rel?"index.html":"");
  // Rebuild the target explicitly for URL paths (root, directory, or asset).
  const target=path.join(root,rel,rel===""||rel.endsWith("/")?"index.html":"");
  const alt=path.join(root,rel,"index.html");
  if(!fs.existsSync(target)&&!fs.existsSync(alt))bad.push(path.relative(root,file)+": broken internal asset/link "+uri);
 }
}
const library=fs.readFileSync(path.join(root,"writeups/index.html"),"utf8");
const writeupContentRoot=path.resolve("src/content/writeups");
if(fs.existsSync(writeupContentRoot)){
 const publishedFiles=walk(writeupContentRoot).filter(file=>file.endsWith(".md") && /^status:[ \t]*(?:"published"|'published'|published)(?:[ \t]*(?:#.*)?)?\r?$/m.test(fs.readFileSync(file,"utf8").split(/^---[ \t]*\r?$/m)[1]||""));
 for(const file of publishedFiles){
   const relative=path.relative(writeupContentRoot,file).split(path.sep).join("/");
   const slug=relative.replace(/\.md$/i,"").replace(/\/index$/i,"");
   const destination=path.join(root,"writeups",slug,"index.html");
   if(!fs.existsSync(destination))bad.push("Published write-up route missing: "+slug);
   if(!library.includes(base+"writeups/"+slug+"/"))bad.push("Write-up missing from catalogue: "+slug);
 }
}
const home=fs.readFileSync(path.join(root,"index.html"),"utf8");
for(const marker of ["NAKORE","CyberMind X","HoneyShield","Ma méthode","Découvrir mes projets",'id="parcours"','id="skills"',"IPNET Institute of Technology","Fortinet NSE 3"]){
 if(!home.includes(marker))bad.push("Homepage marker missing: "+marker);
}
const projects=fs.readFileSync(path.join(root,"projects/index.html"),"utf8");
for(const slug of ["honeyshield","cybermind-x","lumina-academy"]){
 if(!projects.includes(base+"projects/"+slug+"/"))bad.push("Selected project missing: "+slug);
}
const ctf=fs.readFileSync(path.join(root,"ctf/index.html"),"utf8");
if(!ctf.includes("TCC Hack &amp; Defend")||ctf.includes("Pièce jointe"))bad.push("Invalid CTF showcase");
const certPage=fs.readFileSync(path.join(root,"certifications/index.html"),"utf8");
for(const marker of ["Certification obtenue","Fortinet NSE 3","Autres formations et titres"]){
 if(!certPage.includes(marker))bad.push("Certifications marker missing: "+marker);
}
for(const [page,html] of [["Home",home],["Certifications",certPage]]){
 for(const marker of ["Certifications en préparation","Examens en préparation","HTB CPTS","Hackviser CAPT"]){
  if(html.includes(marker))bad.push(page+": unwanted exam goal text: "+marker);
 }
}
if(bad.length){console.error("Site checks failed:\n"+bad.join("\n"));process.exit(1)}
console.log("Site checks passed: "+htmls.length+" HTML pages; "+required.length+" required routes; all internal href/src references resolved.");
