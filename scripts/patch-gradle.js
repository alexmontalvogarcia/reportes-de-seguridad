// Usa un espejo de Maven Central (de Google) antes que repo.maven.apache.org,
// que a veces responde 429 "Too Many Requests" a los servidores de GitHub.
const fs = require("fs");
const path = require("path");
const MIRROR = 'maven { url "https://maven-central.storage-download.googleapis.com/maven2/" }';
const files = [];
function walk(dir, depth) {
  if (!fs.existsSync(dir) || depth > 4) return;
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    const st = fs.statSync(p);
    if (st.isDirectory()) {
      if (f === "build" || f === ".gradle") continue;
      walk(p, depth + 1);
    } else if (f === "build.gradle" || f === "settings.gradle") files.push(p);
  }
}
walk("android", 0);
for (const pkg of ["core", "android", "filesystem", "share", "camera"]) {
  walk(path.join("node_modules", "@capacitor", pkg, pkg === "android" ? "capacitor" : "android"), 2);
}
let n = 0;
for (const f of files) {
  let s = fs.readFileSync(f, "utf8");
  if (s.includes("maven-central.storage-download.googleapis.com") || !s.includes("mavenCentral()")) continue;
  s = s.replace(/mavenCentral\(\)/g, MIRROR + "\n        mavenCentral()");
  fs.writeFileSync(f, s);
  n++;
}
console.log("Espejo de Maven agregado en " + n + " archivo(s)");
