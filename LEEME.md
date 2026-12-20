# Reportes de Seguridad (app Android)

Formulario de reportes de seguridad que guarda cada registro en el teléfono,
genera un PDF con folio y exporta todo a Excel. Funciona sin internet.

## Opción A: obtener el APK sin instalar nada (GitHub Actions)
1. Crea una cuenta gratis en https://github.com y un repositorio nuevo (privado está bien).
2. Sube TODO el contenido de esta carpeta (incluida la carpeta oculta `.github`).
3. Ve a la pestaña **Actions** → **Compilar APK** → **Run workflow**.
4. Espera unos 5-10 minutos. Al terminar, entra a la ejecución y descarga
   el artefacto **reportes-seguridad-apk** (un .zip con `app-debug.apk`).
5. Pasa el APK al celular, ábrelo y permite "instalar apps de orígenes desconocidos".

## Opción B: compilar en tu computadora
Necesitas Node.js 20+, JDK 17 y Android Studio.

    npm install
    npx cap add android
    node scripts/add-permissions.js
    npx cap sync android
    npx cap open android

En Android Studio: **Build → Build APK(s)**.
El archivo queda en `android/app/build/outputs/apk/debug/app-debug.apk`.

## Probar en el navegador (sin APK)
Abre `www/index.html` en Chrome. Ahí los PDF y el Excel se descargan directo.

## Si la cámara no abre
1. Desinstala la app anterior y compila e instala el APK nuevo (así se vuelven a pedir los permisos).
2. Acepta el permiso de cámara cuando el teléfono lo pida. Si ya lo negaste: Ajustes → Apps → Reportes de Seguridad → Permisos → Cámara.
3. Si falla, la app muestra en rojo el motivo exacto: ese texto sirve para encontrar el problema.

## Notas
- La cámara usa el componente nativo de Android. La primera vez que se toca "Tomar foto",
  el teléfono pide permiso de cámara: hay que aceptarlo. Si se negó, se activa en
  Ajustes → Apps → Reportes de Seguridad → Permisos.
- En el celular, al generar un PDF o Excel se abre el menú de compartir de Android:
  elige "Guardar en Archivos/Drive" o envíalo por WhatsApp o correo.
- Los registros viven solo en el teléfono donde se capturaron. Exporta a Excel
  periódicamente como respaldo.
- Este APK es de depuración (para instalar directo). Para publicar en Play Store
  hay que generar un APK/AAB firmado (release).
