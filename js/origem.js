/* Código do Pai Forte — guarda a origem real do visitante (30 dias) e manda pro checkout da Hotmart.
   src = de onde a pessoa veio (dm-manual, story-x, bio, ref-instagram...)
   sck = caminho dentro do site (home-kits, achados, pagina-manual...) */
(function () {
  try {
    var KEY = 'cpf_origem_v1', DIAS = 30;
    var INTERNO = /^(home|pagina|achados|kits|presente|cuida|resultados|treino|parcerias|site|ponte|bloco|lead)/i;
    var qs = new URLSearchParams(location.search);
    var urlSrc = qs.get('src');

    function salvar(v) {
      try { localStorage.setItem(KEY, JSON.stringify({ s: v, t: Date.now() })); } catch (e) {}
    }
    function lerOrigem() {
      try {
        var o = JSON.parse(localStorage.getItem(KEY) || 'null');
        if (o && o.s && Date.now() - o.t < DIAS * 864e5) return o.s;
      } catch (e) {}
      return null;
    }

    if (urlSrc && !INTERNO.test(urlSrc)) {
      salvar(urlSrc.slice(0, 60));
    } else if (!urlSrc && document.referrer) {
      var host = '';
      try { host = new URL(document.referrer).hostname.replace(/^www\./, ''); } catch (e) {}
      if (host && host.indexOf('codigodopaiforte.com.br') === -1) {
        var nome = /instagram/.test(host) ? 'instagram' : /facebook|fb\.me/.test(host) ? 'facebook'
          : /google/.test(host) ? 'google' : /whatsapp|wa\.me/.test(host) ? 'whatsapp'
          : /linkedin|lnkd/.test(host) ? 'linkedin' : /youtube|youtu\.be/.test(host) ? 'youtube'
          : /tiktok/.test(host) ? 'tiktok' : host.split('.')[0];
        salvar('ref-' + nome);
      }
    }

    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href*="pay.hotmart.com"]');
      if (!a) return;
      var origem = lerOrigem();
      if (!origem) return;
      var u = new URL(a.href);
      var atual = u.searchParams.get('src');
      var caminho = (urlSrc && INTERNO.test(urlSrc)) ? urlSrc : (u.searchParams.get('sck') || atual);
      if (caminho && caminho !== origem) u.searchParams.set('sck', caminho);
      u.searchParams.set('src', origem);
      a.href = u.toString();
    }, true);
  } catch (e) {}
})();
