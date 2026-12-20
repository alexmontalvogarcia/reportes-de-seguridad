// Agrega el permiso de cámara al AndroidManifest que genera Capacitor.
const fs = require("fs");
const p = "android/app/src/main/AndroidManifest.xml";
let m = fs.readFileSync(p, "utf8");
if (!m.includes("android.permission.CAMERA")) {
  m = m.replace(
    "</manifest>",
    '    <uses-permission android:name="android.permission.CAMERA" />\n' +
    '    <uses-feature android:name="android.hardware.camera" android:required="false" />\n</manifest>'
  );
  fs.writeFileSync(p, m);
  console.log("Permiso de cámara agregado");
} else {
  console.log("El permiso de cámara ya existía");
}
