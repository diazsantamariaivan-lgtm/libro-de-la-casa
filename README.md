# El libro de la casa
*Tu casa, explicada.*

Una app para el móvil donde guardas todo lo que hay que saber de una vivienda: llaves de paso, cuadro eléctrico, aparatos y garantías, profesionales y revisiones. También sirve para huéspedes e inquilinos: escanean un QR, ven su guía y te avisan si algo se rompe o falta.

---

## Qué hay en esta carpeta

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La app entera |
| `config.js` | Aquí pegas las claves de tu Firebase (paso 2) |
| `nube.js` | Conexión con Firebase (no hace falta tocarlo) |
| `firestore.rules` | Reglas de seguridad de la base de datos |
| `manifest.webmanifest`, `sw.js`, `icons/` | Permiten instalarla en el móvil como una app y abrirla sin internet |
| `marca/` | Logo para la ficha de Play Store, carteles, etc. |
| `.nojekyll` | Necesario para GitHub Pages (no lo borres) |

---

## Paso 1 · Subirla a GitHub Pages (gratis)

1. Entra en **github.com** con tu cuenta y pulsa **New** (nuevo repositorio).
2. Nombre: `libro-de-la-casa`. Márcalo como **Public**. Pulsa **Create repository**.
3. En la página del repositorio pulsa **uploading an existing file**.
4. Descomprime el zip en tu ordenador y **arrastra todo el contenido de la carpeta** (no la carpeta en sí, sino lo que hay dentro, incluida la carpeta `icons`). Pulsa **Commit changes**.
   - Si `.nojekyll` no aparece al arrastrar (Windows oculta los archivos que empiezan por punto), créalo desde GitHub: **Add file → Create new file**, nombre `.nojekyll`, déjalo vacío y guarda.
5. Ve a **Settings → Pages**. En *Branch* elige `main` y carpeta `/ (root)`. Pulsa **Save**.
6. Espera 1 o 2 minutos. Tu app estará en:
   **`https://TU-USUARIO.github.io/libro-de-la-casa/`**

Ya funciona así, con los avisos de huéspedes por WhatsApp.

---

## Paso 2 · Conectar Firebase (avisos directos a la app)

1. Entra en **console.firebase.google.com** → **Crear un proyecto** → nombre `libro-de-la-casa`. Google Analytics no hace falta.
2. **Activar el inicio de sesión anónimo:** menú *Compilación → Authentication → Comenzar → Método de acceso → Anónimo → Habilitar → Guardar*.
3. **Autorizar tu web:** en *Authentication → Configuración → Dominios autorizados → Agregar dominio*: `TU-USUARIO.github.io`.
4. **Crear la base de datos:** *Compilación → Firestore Database → Crear base de datos →* ubicación **europe-southwest1 (Madrid)** → *modo de producción*.
5. **Poner las reglas de seguridad:** en Firestore, pestaña **Reglas**: borra lo que haya, pega el contenido de `firestore.rules` y pulsa **Publicar**.
6. **Sacar tus claves:** ⚙️ *Configuración del proyecto → Tus apps →* botón **`</>`** (Web) → nombre `libro-web` → *Registrar app*. Copia el bloque `firebaseConfig = { … }`.
7. **Pegarlas en la app:** en GitHub abre `config.js` → ✏️ (editar) → cambia `window.FIREBASE_CONFIG = null;` por tus claves, como en el ejemplo del propio archivo → *Commit changes*.
8. **Publicar la versión nueva:** abre `sw.js` en GitHub, cambia `libro-casa-v1` por `libro-casa-v2` y guarda. Hazlo **cada vez** que cambies algo, para que los móviles cojan la versión nueva.

Para comprobarlo, en la app ve a *Huéspedes e inquilinos*: debe poner **"Avisos directos a la app: activados"**.

> Todo esto entra en el plan gratuito de Firebase (Spark). Las fotos de los avisos se guardan reducidas dentro de la base de datos, así no hace falta el plan de pago.

---

## Paso 3 · Pasárselo a tus amigos para que lo prueben

Mándales este mensaje por WhatsApp:

> Estoy probando una app que he hecho: **El libro de la casa**. Sirve para tener apuntado todo lo de tu casa (llave del agua, cuadro eléctrico, garantías, revisiones…) y, si tienes un piso de alquiler, para que el inquilino te avise si algo se rompe.
> 1. Abre este enlace en el móvil: https://TU-USUARIO.github.io/libro-de-la-casa/
> 2. Instálala: en Android, menú ⋮ → **Añadir a pantalla de inicio** (o "Instalar app"). En iPhone (Safari): botón compartir → **Añadir a pantalla de inicio**.
> 3. Úsala unos días con tu casa y cuéntame qué echas en falta y qué te sobra.

**Qué conviene que sepan:**
- Los datos de cada uno se quedan **en su propio móvil**. Nadie ve los de nadie, tampoco tú.
- Si borran los datos del navegador o cambian de móvil, pierden el libro. Que hagan **Pasar el libro → Hacer copia de todo** de vez en cuando.
- Si tienen piso de alquiler, que prueben el QR: que lo escanee otra persona y mande un aviso.

**Qué preguntarles después:**
1. ¿Qué apuntaste primero? ¿Te costó algo?
2. ¿La usarías de verdad? ¿Pagarías por la versión PRO? ¿Cuánto?
3. ¿Qué le falta?

---

## Novedades 1.4.0

- **Leer fotos sin internet** (carpeta `ocr/`, Tesseract.js, licencia Apache 2.0): leer el cuadro eléctrico con una foto, placas y facturas de aparatos, pólizas del seguro, facturas y certificados de los trabajos.
- **«Quién hizo qué»** une profesionales y trabajos/obras en un solo capítulo.
- **Añadir trabajos a mano** (1.3.0).

## Novedades 1.2.0

- **Plano de la casa** con chinchetas (llaves, cuadro, aparatos u otra cosa). En Emergencia se ve dónde está la llave.
- **Seguro del hogar**: póliza y botón «Llamar al seguro 24 h» en Emergencia; aviso antes de la renovación.
- **Mi libro en PDF** (en *Pasar el libro*): para imprimir o guardar como PDF.
- **Almacén grande**: los datos pasan a IndexedDB (cabe mucho más). Al abrir la versión nueva se copian solos y se guarda una copia de seguridad; la copia antigua del navegador no se borra.

## Recibir el trabajo de un profesional

Cualquier profesional (con Libro de revisiones) puede pasar al dueño un archivo `.json` con su trabajo. El dueño lo abre en **Obras y trabajos → Recibir trabajo de un profesional** (o en *Pasar el libro*), elige la vivienda y se suma a su libro sin duplicar nada. En `ejemplos/aportacion_electricista.json` tienes uno de prueba.

## Cosas que aún no tiene (siguientes pasos)

- **Cobros reales de PRO:** ahora el botón PRO es una demo. Se cobrará cuando esté en Play Store.
- **Notificación con el móvil bloqueado:** ahora el aviso llega cuando la app está abierta (o en segundo plano reciente). Para avisos con el móvil bloqueado hace falta Firebase Cloud Messaging con una función en el servidor (plan Blaze, de pago por uso).
- **Sincronizar entre móviles y cuentas:** ahora cada dueño queda identificado en su móvil de forma anónima. Más adelante: entrar con Google, para no perder nada al cambiar de móvil y compartir el libro con la familia (PRO).
- **Play Store:** con la web ya publicada, se empaqueta como app Android (TWA, por ejemplo con *Bubblewrap* o *PWABuilder*) y se sube con tu cuenta de desarrollador.

---

*Código QR generado con qrcode-generator de Kazuhiko Arase (licencia MIT).*
