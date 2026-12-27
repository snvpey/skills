// Remplace la sauvegarde de claude.ai quand la page tourne dans l'app de bureau.
// Les ajouts et modifications restent sur l'ordinateur (localStorage).
if (!window.claude) {
  const CLE = 'skills-local', ecoute = [];
  let docs = new Map();
  try { docs = new Map(JSON.parse(localStorage.getItem(CLE) || '[]')); } catch {}
  const prevenir = () => {
    const vue = { metadata: { fromCache: false }, docs: [...docs].map(([id, d]) => ({ id, data: () => ({ ...d }) })) };
    ecoute.forEach(f => f(vue));
  };
  const ecrire = suite => { localStorage.setItem(CLE, JSON.stringify([...suite])); docs = suite; prevenir(); };
  const db = {
    doc: chemin => {
      const id = chemin.split('/')[1];
      return {
        set: async d => ecrire(new Map(docs).set(id, d)),
        delete: async () => { const s = new Map(docs); s.delete(id); ecrire(s); },
      };
    },
    collection: () => ({ onSnapshot: f => { ecoute.push(f); setTimeout(prevenir); } }),
  };
  window.claude = { use: async nom => (nom === 'db' ? db : null) };
}
