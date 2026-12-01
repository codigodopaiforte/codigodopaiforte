/* Código do Pai Forte — cadastro antes do download dos presentes.
   Envia pro Google Form "Leads - Presentes Código do Pai Forte" (planilha "Leads Pai Forte - Presentes"). */
(function () {
  var FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSfNO3y67zipN1vrJ19GG471ktm9f54cJ1LTnyvNeiQN2f1AiA/formResponse';
  var F = { nome: 'entry.1465031593', email: 'entry.1881172295', whats: 'entry.595527587',
            idade: 'entry.156680401', material: 'entry.277978844', origem: 'entry.947827160' };
  var KEY = 'cpf_lead_v1';

  function jaCadastrado() { try { return !!localStorage.getItem(KEY); } catch (e) { return false; } }
  function salvar(d) { try { localStorage.setItem(KEY, JSON.stringify({ n: d.nome, t: Date.now() })); } catch (e) {} }
  function origem() {
    var s = '';
    try { s = new URLSearchParams(location.search).get('src') || ''; } catch (e) {}
    return (s || (document.referrer ? 'ref:' + document.referrer.split('/')[2] : 'direto')) + ' @' + location.pathname;
  }
  var NOMES = { 'Ninguem te Avisou Sobre Isso': 'Ningu\u00e9m te Avisou Sobre Isso', 'E Quem Cuida do Pai': 'E Quem Cuida do Pai?' };
  function nomeArquivo(href) { var n = decodeURIComponent((href.split('?')[0].split('/').pop() || '').replace(/\.pdf$/i, '').replace(/_/g, ' ')); return NOMES[n] || n; }

  var css = '' +
  '.lg-back{position:fixed;inset:0;background:rgba(14,16,19,.62);display:flex;align-items:flex-end;justify-content:center;z-index:9999;padding:0}' +
  '@media(min-width:640px){.lg-back{align-items:center;padding:24px}}' +
  '.lg-box{background:var(--paper,#F3F2EF);color:var(--text,#1B1D20);width:100%;max-width:460px;border-radius:18px 18px 0 0;padding:26px 22px 22px;font-family:var(--sans,system-ui,sans-serif);max-height:92vh;overflow:auto;box-shadow:0 -8px 40px rgba(0,0,0,.25)}' +
  '@media(min-width:640px){.lg-box{border-radius:18px}}' +
  '.lg-box h3{font-family:var(--serif,Georgia,serif);font-size:26px;line-height:1.15;margin:0 0 6px;font-weight:600}' +
  '.lg-box p.lg-sub{margin:0 0 18px;color:var(--muted,#686A6F);font-size:15px;line-height:1.45}' +
  '.lg-box label{display:block;font-size:14px;font-weight:600;margin:12px 0 5px}' +
  '.lg-box label small{font-weight:400;color:var(--muted,#686A6F)}' +
  '.lg-box input,.lg-box select{width:100%;box-sizing:border-box;font:inherit;font-size:16px;padding:13px 14px;border:1.5px solid var(--line,#DCDAD4);border-radius:10px;background:#fff;color:inherit}' +
  '.lg-box input:focus,.lg-box select:focus{outline:none;border-color:var(--brass,#B8893A);box-shadow:0 0 0 3px rgba(184,137,58,.18)}' +
  '.lg-go{display:block;box-sizing:border-box;width:100%;margin-top:18px;border:0;cursor:pointer;text-align:center;text-decoration:none;background:var(--brass,#B8893A);color:#16130D;font:inherit;font-weight:700;font-size:17px;padding:17px 18px;border-radius:10px}' +
  '.lg-go:hover{background:var(--brass-2,#D4A954)}.lg-go:focus-visible{outline:3px solid #16130D;outline-offset:2px}' +
  '.lg-go[disabled]{opacity:.6;cursor:wait}' +
  '.lg-legal{font-size:12.5px;color:var(--muted,#686A6F);line-height:1.45;margin:12px 0 0}' +
  '.lg-x{float:right;background:none;border:0;font-size:26px;line-height:1;color:var(--muted,#686A6F);cursor:pointer;padding:0 0 0 12px;margin:-6px -4px 0 0}' +
  '.lg-err{color:#B9402B;font-size:14px;margin:10px 0 0;display:none}' +
  '.lg-ok a.lg-go{margin-top:12px}.lg-ok a.lg-go.lg-alt{background:transparent;border:1.5px solid var(--brass,#B8893A)}';

  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var back = null, alvo = null;

  function fechar() { if (back) { back.remove(); back = null; document.body.style.overflow = ''; if (alvo) alvo.focus(); } }

  function abrir(link) {
    alvo = link;
    var material = link.getAttribute('data-material') || nomeArquivo(link.getAttribute('href'));
    back = document.createElement('div');
    back.className = 'lg-back';
    back.innerHTML =
      '<div class="lg-box" role="dialog" aria-modal="true" aria-labelledby="lg-t">' +
      '<button class="lg-x" type="button" aria-label="Fechar">\u00d7</button>' +
      '<h3 id="lg-t">Seu presente t\u00e1 a um passo</h3>' +
      '<p class="lg-sub">Me diz pra quem eu t\u00f4 mandando. O download libera na hora, e de vez em quando eu te mando conte\u00fado pra fase do seu filho.</p>' +
      '<form novalidate>' +
      '<label for="lg-n">Seu nome</label><input id="lg-n" name="nome" autocomplete="given-name" required>' +
      '<label for="lg-e">Seu melhor e-mail</label><input id="lg-e" name="email" type="email" autocomplete="email" inputmode="email" required>' +
      '<label for="lg-w">WhatsApp <small>(opcional)</small></label><input id="lg-w" name="whats" type="tel" autocomplete="tel" inputmode="tel" placeholder="(11) 99999-9999">' +
      '<label for="lg-i">Idade do seu filho</label><select id="lg-i" name="idade">' +
        '<option value="">Escolhe uma op\u00e7\u00e3o</option><option>Ainda vai nascer</option><option>0 a 1 ano</option><option>1 a 2 anos</option>' +
        '<option>2 a 3 anos</option><option>3 a 4 anos</option><option>4 a 6 anos</option><option>Mais de 6 anos</option><option>Tenho mais de um filho</option></select>' +
      '<p class="lg-err" role="alert"></p>' +
      '<button class="lg-go" type="submit">Liberar meu presente</button>' +
      '<p class="lg-legal">Seus dados ficam s\u00f3 com o C\u00f3digo do Pai Forte. Voc\u00ea pode pedir pra sair da lista quando quiser, \u00e9 s\u00f3 responder qualquer mensagem.</p>' +
      '</form></div>';
    document.body.appendChild(back);
    document.body.style.overflow = 'hidden';
    back.addEventListener('click', function (e) { if (e.target === back) fechar(); });
    back.querySelector('.lg-x').addEventListener('click', fechar);
    document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { fechar(); document.removeEventListener('keydown', esc); } });
    var form = back.querySelector('form');
    setTimeout(function () { form.nome.focus(); }, 50);

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var err = back.querySelector('.lg-err');
      var d = { nome: form.nome.value.trim(), email: form.email.value.trim(), whats: form.whats.value.trim(), idade: form.idade.value };
      if (d.nome.length < 2) { err.textContent = 'Escreve seu nome pra eu saber com quem t\u00f4 falando.'; err.style.display = 'block'; form.nome.focus(); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) { err.textContent = 'Confere o e-mail, parece que faltou alguma coisa.'; err.style.display = 'block'; form.email.focus(); return; }
      err.style.display = 'none';
      var btn = form.querySelector('.lg-go'); btn.disabled = true; btn.textContent = 'Liberando\u2026';

      var body = new URLSearchParams();
      body.append(F.nome, d.nome); body.append(F.email, d.email); body.append(F.whats, d.whats);
      body.append(F.idade, d.idade); body.append(F.material, material); body.append(F.origem, origem());
      var fim = function () { salvar(d); liberado(d.nome.split(' ')[0]); };
      try {
        fetch(FORM, { method: 'POST', mode: 'no-cors', body: body }).then(fim, fim);
      } catch (x) { fim(); }
      try { if (window.fbq) fbq('track', 'Lead', { content_name: material }); } catch (x) {}
      setTimeout(function () { if (back && btn.disabled) fim(); }, 4000);
    });
  }

  function liberado(nome) {
    if (!back) return;
    var box = back.querySelector('.lg-box');
    var pdfs = [].slice.call(document.querySelectorAll('a[href*=".pdf"]'));
    var vistos = {}, botoes = '';
    pdfs.forEach(function (a) {
      var h = a.getAttribute('href'); if (vistos[h]) return; vistos[h] = 1;
      var cls = h === alvo.getAttribute('href') ? 'lg-go' : 'lg-go lg-alt';
      botoes += '<a class="' + cls + '" href="' + h + '" target="_blank" rel="noopener">Baixar ' + nomeArquivo(h) + '</a>';
    });
    box.innerHTML = '<button class="lg-x" type="button" aria-label="Fechar">\u00d7</button>' +
      '<div class="lg-ok"><h3 id="lg-t">Pronto, ' + nome.replace(/[<>&"]/g, '') + '. T\u00e1 liberado.</h3>' +
      '<p class="lg-sub">Toca pra abrir e salva no celular. Se quiser baixar de novo depois, \u00e9 s\u00f3 voltar nesta p\u00e1gina.</p>' + botoes + '</div>';
    box.querySelector('.lg-x').addEventListener('click', fechar);
    var primeiro = box.querySelector('a.lg-go'); if (primeiro) primeiro.focus();
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*=".pdf"]');
    if (!a || jaCadastrado() || (back && back.contains(a))) return;
    e.preventDefault();
    abrir(a);
  }, true);
})();
