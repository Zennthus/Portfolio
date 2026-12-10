// Contador de visitas privado. Não guarda nome, IP nem cookie: só um código aleatório por navegador.
(() => {
  if (location.hostname !== 'zennthus.github.io') return; // não conta testes no seu PC
  try {
    if (localStorage.getItem('portfolio_dono')) return; // não conta o dono
    let id = localStorage.getItem('portfolio_visitante');
    if (!id) { id = crypto.randomUUID(); localStorage.setItem('portfolio_visitante', id); }
    fetch('https://okezalbkitusnnwbuwpv.supabase.co/rest/v1/rpc/portfolio_registrar_visita', {
      method: 'POST',
      headers: { apikey: 'sb_publishable_HBiGgBb84D1nO_pelSx7tw_wf1KW49O', 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_visitante: id }),
      keepalive: true
    }).catch(() => {});
  } catch {} // navegador bloqueou o armazenamento: o site segue normal
})();
