/*  CONFIGURACIÓN DE FIREBASE
    1. Entra en https://console.firebase.google.com → tu proyecto → ⚙️ Configuración del proyecto
    2. En "Tus apps" pulsa </> (Web), regístrala y copia el bloque firebaseConfig.
    3. Pégalo aquí sustituyendo el null.
    Si lo dejas en null, la app funciona igual pero los avisos de huéspedes llegan solo por WhatsApp.
    (Estas claves no son secretas: lo que protege tus datos son las reglas de firestore.rules) */
window.FIREBASE_CONFIG = null;
/* Ejemplo:
window.FIREBASE_CONFIG = {
  apiKey: "AIza...",
  authDomain: "libro-de-la-casa.firebaseapp.com",
  projectId: "libro-de-la-casa",
  storageBucket: "libro-de-la-casa.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abc123"
};
*/
