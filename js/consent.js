/* ==========================================================================
   consent.js — igorbrazao.com.br
   Banner de cookies (LGPD). O Google Analytics só grava cookies de medição
   depois que o visitante aceita. Quem recusa continua navegando normalmente.
   A escolha fica salva no navegador e o banner não volta enquanto ela existir.
   ========================================================================== */
(function () {
  var CHAVE = 'ib_consent';

  function gravar(valor) {
    try { localStorage.setItem(CHAVE, valor); } catch (e) { /* navegação privada */ }
  }
  function ler() {
    try { return localStorage.getItem(CHAVE); } catch (e) { return null; }
  }
  function atualizar(aceito) {
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        analytics_storage: aceito ? 'granted' : 'denied'
      });
    }
  }

  function estilo() {
    var css = '.ib-cookies{position:fixed;left:0;right:0;bottom:0;z-index:300;background:#0a0c10;color:#cbd2de;'
      + 'font-family:"Plus Jakarta Sans",sans-serif;font-size:.85rem;line-height:1.55;padding:1rem 1.25rem;'
      + 'box-shadow:0 -10px 30px rgba(0,0,0,.3);display:flex;flex-wrap:wrap;gap:.8rem 1.2rem;align-items:center;justify-content:space-between}'
      + '.ib-cookies p{margin:0;max-width:760px}'
      + '.ib-cookies a{color:#d9c199}'
      + '.ib-cookies .ib-botoes{display:flex;gap:.6rem}'
      + '.ib-cookies button{font:inherit;font-weight:700;font-size:.82rem;padding:.6rem 1.1rem;border-radius:6px;cursor:pointer;border:1px solid transparent}'
      + '.ib-cookies .ib-aceitar{background:#b08d57;color:#1a1305}'
      + '.ib-cookies .ib-recusar{background:transparent;color:#fff;border-color:rgba(255,255,255,.25)}';
    var s = document.createElement('style');
    s.textContent = css;
    document.head.appendChild(s);
  }

  function mostrar() {
    estilo();
    var box = document.createElement('div');
    box.className = 'ib-cookies';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Aviso de cookies');
    box.innerHTML = '<p>Usamos cookies de medição para entender como o site é usado e melhorar o conteúdo. '
      + 'Você escolhe se aceita. Detalhes na <a href="politica-de-privacidade.html">Política de Privacidade</a>.</p>'
      + '<div class="ib-botoes"><button type="button" class="ib-recusar">Recusar</button>'
      + '<button type="button" class="ib-aceitar">Aceitar</button></div>';
    document.body.appendChild(box);

    box.querySelector('.ib-aceitar').addEventListener('click', function () {
      gravar('aceito'); atualizar(true); box.remove();
    });
    box.querySelector('.ib-recusar').addEventListener('click', function () {
      gravar('recusado'); atualizar(false); box.remove();
    });
  }

  // Ao carregar: aplica a escolha salva, ou mostra o banner se ainda não houve escolha.
  var escolha = ler();
  if (escolha === 'aceito') { atualizar(true); }
  else if (escolha === 'recusado') { atualizar(false); }
  else {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', mostrar);
    } else { mostrar(); }
  }
})();
