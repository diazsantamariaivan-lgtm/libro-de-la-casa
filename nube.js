// Conexión con Firebase: los avisos de huéspedes llegan directos a la app del dueño.
const V = "10.14.1", B = `https://www.gstatic.com/firebasejs/${V}/`;
const cfg = window.FIREBASE_CONFIG;
if (cfg && cfg.apiKey) {
  const { initializeApp } = await import(B + "firebase-app.js");
  const { getAuth, signInAnonymously, onAuthStateChanged } = await import(B + "firebase-auth.js");
  const { getFirestore, doc, getDoc, setDoc, updateDoc, addDoc, collection, query, where, onSnapshot, serverTimestamp } = await import(B + "firebase-firestore.js");
  const app = initializeApp(cfg), auth = getAuth(app), db = getFirestore(app);
  const user = new Promise((res, rej) => {
    const off = onAuthStateChanged(auth, u => { if (u) { off(); res(u); } else signInAnonymously(auth).catch(rej); });
  });
  const listening = new Set();
  window.NUBE = {
    // Registra la vivienda en la nube como tuya (solo la primera vez).
    async ensureCasa(id, nombre) {
      const u = await user, ref = doc(db, "casas", id);
      let existe = false;
      try { existe = (await getDoc(ref)).exists(); } catch (e) { existe = false; }
      if (existe) await updateDoc(ref, { nombre });
      else await setDoc(ref, { ownerUid: u.uid, nombre, creada: serverTimestamp() });
    },
    // El huésped envía un aviso.
    async sendInc(casaId, data) {
      await user;
      await addDoc(collection(db, "casas", casaId, "incidencias"), { ...data, creada: serverTimestamp(), recibida: false });
    },
    // El dueño escucha los avisos nuevos.
    listen(casaId, cb) {
      if (listening.has(casaId)) return; listening.add(casaId);
      user.then(() => onSnapshot(
        query(collection(db, "casas", casaId, "incidencias"), where("recibida", "==", false)),
        snap => snap.docChanges().forEach(ch => { if (ch.type === "added") cb({ id: ch.doc.id, ...ch.doc.data() }); }),
        e => { listening.delete(casaId); console.warn("Firebase:", e.message); }
      ));
    },
    markReceived(casaId, id) { return updateDoc(doc(db, "casas", casaId, "incidencias", id), { recibida: true }); }
  };
  if (window.onNubeReady) window.onNubeReady();
}
