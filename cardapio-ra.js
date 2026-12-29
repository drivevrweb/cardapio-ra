//vr-theme-vrweb/cardapio-ra/cardapio-ra.js
(function () {
    var raiz = document.querySelector('[data-cardapio-ra]');
    if (!raiz || raiz.getAttribute('data-cardapio-ra-pronto')) return;
    raiz.setAttribute('data-cardapio-ra-pronto', '1');
    if (!window.customElements || !customElements.get('model-viewer')) {
        var s = document.createElement('script');
        s.type = 'module';
        s.src = 'https://ajax.googleapis.com/ajax/libs/model-viewer/4.4.0/model-viewer.min.js';
        document.head.appendChild(s);
    }
    var itens = [
        { slug: 'lanche', nome: 'X-Tudo da Casa', preco: 'R$ 34,90', selo: '🔥 MAIS PEDIDO', desc: 'Pão brioche, 2 carnes, queijo, bacon, alface, tomate, cebola roxa e molho especial.', selos: ['👤 Serve 1 pessoa', '🕒 15–20 min', '📏 15 cm de verdade'] },
        { slug: 'pizza', nome: 'Pizza Pepperoni', preco: 'R$ 59,90', selo: '🍕 30 CM', desc: 'Massa artesanal, molho de tomate, muçarela e pepperoni crocante.', selos: ['👥 Serve 2–3 pessoas', '🕒 25–30 min', '📏 30 cm de verdade'] },
        { slug: 'batata', nome: 'Batata Frita', preco: 'R$ 24,90', selo: '🍟 PORÇÃO', desc: 'Batata crocante por fora, macia por dentro, com sal e páprica.', selos: ['👥 Serve 2 pessoas', '🕒 10–15 min', '📏 Porção de verdade'] },
        { slug: 'hotdog', nome: 'Hot Dog da Casa', preco: 'R$ 19,90', selo: '🌭 CLÁSSICO', desc: 'Pão macio, salsicha grelhada, molho especial e batata palha.', selos: ['👤 Serve 1 pessoa', '🕒 10 min', '📏 20 cm de verdade'] },
        { slug: 'refrigerante', nome: 'Refrigerante Lata', preco: 'R$ 7,00', selo: '🥤 GELADO', desc: 'Lata de 350 ml, servida bem gelada.', selos: ['👤 Serve 1 pessoa', '🕒 Na hora', '📏 Lata de verdade'] }
    ];
    var modelo = raiz.querySelector('[data-cardapio-ra-modelo]');
    var aviso = raiz.querySelector('[data-cardapio-ra-aviso]');
    var caixa = raiz.querySelector('[data-cardapio-ra-itens]');
    function mostrar(item, botao) {
        modelo.src = raiz.getAttribute('data-modelo-base') + item.slug + '.glb?v=7';
        modelo.alt = 'Modelo 3D de ' + item.nome;
        raiz.querySelector('[data-cardapio-ra-nome]').textContent = item.nome;
        raiz.querySelector('[data-cardapio-ra-preco]').textContent = item.preco;
        raiz.querySelector('[data-cardapio-ra-desc]').textContent = item.desc;
        raiz.querySelector('[data-cardapio-ra-selo]').textContent = item.selo;
        raiz.querySelector('[data-cardapio-ra-selos]').innerHTML = item.selos.map(function (t) { return '<span>' + t + '</span>'; }).join('');
        aviso.hidden = true;
        caixa.querySelectorAll('button').forEach(function (b) { b.classList.toggle('div-cardapio-ra-item-ativo', b === botao); });
    }
    itens.forEach(function (item, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'div-cardapio-ra-item';
        b.textContent = item.nome;
        b.addEventListener('click', function () { mostrar(item, b); });
        caixa.appendChild(b);
        if (i === 0) mostrar(item, b);
    });
    var itemAtual = itens[0];
    var mostrarOriginal = mostrar;
    mostrar = function (item, botao) { itemAtual = item; mostrarOriginal(item, botao); };
    raiz.querySelector('[data-cardapio-ra-ar]').addEventListener('click', function () {
        modelo.setAttribute('ar-modes', 'webxr scene-viewer quick-look');
        aviso.hidden = true;
        if (modelo.canActivateAR) { modelo.activateAR().catch(function (e) { aviso.hidden = false; dizer('Erro ao abrir AR: ' + (e && e.message ? e.message : e)); }); }
        else { aviso.hidden = false; aviso.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    });
    raiz.querySelector('[data-cardapio-ra-ar2]').addEventListener('click', function () {
        var arquivo = new URL(raiz.getAttribute('data-modelo-base') + itemAtual.slug + '.glb?v=7', location.href).href;
        var intent = 'intent://arvr.google.com/scene-viewer/1.0?file=' + encodeURIComponent(arquivo) +
            '&mode=ar_only&resizable=false&title=' + encodeURIComponent(itemAtual.nome) +
            '#Intent;scheme=https;package=com.google.ar.core;action=android.intent.action.VIEW;S.browser_fallback_url=' +
            encodeURIComponent(location.href) + ';end;';
        location.href = intent;
    });
    raiz.querySelector('[data-cardapio-ra-ar3]').addEventListener('click', function () {
        var arquivo = new URL(raiz.getAttribute('data-modelo-base') + itemAtual.slug + '.glb?v=7', location.href).href;
        var intent = 'intent://arvr.google.com/scene-viewer/1.0?file=' + encodeURIComponent(arquivo) +
            '&mode=ar_preferred&resizable=false&title=' + encodeURIComponent(itemAtual.nome) +
            '#Intent;scheme=https;package=com.google.android.googlequicksearchbox;action=android.intent.action.VIEW;S.browser_fallback_url=' +
            encodeURIComponent(location.href) + ';end;';
        location.href = intent;
    });
    var diag = raiz.querySelector('[data-cardapio-ra-diag]');
    function dizer(t) { if (diag) diag.textContent = t; }
    var ua = navigator.userAgent;
    var navegador = /; wv\)/.test(ua) ? 'navegador interno de aplicativo' : (/Chrome\//.test(ua) ? 'Chrome' : 'outro navegador');
    dizer('Abrindo em: ' + navegador + ' • conferindo AR…');
    if (navigator.xr && navigator.xr.isSessionSupported) {
        navigator.xr.isSessionSupported('immersive-ar').then(function (ok) {
            dizer('Abrindo em: ' + navegador + ' • AR no navegador: ' + (ok ? 'sim' : 'não') + ' • botão AR: ' + (modelo.canActivateAR ? 'pronto' : 'indisponível'));
        }).catch(function () { dizer('Abrindo em: ' + navegador + ' • AR no navegador: erro ao conferir'); });
    } else {
        dizer('Abrindo em: ' + navegador + ' • AR no navegador: não suportado aqui');
    }
    modelo.addEventListener('ar-status', function (e) {
        dizer('Status do AR: ' + e.detail.status);
        if (e.detail.status === 'failed') aviso.hidden = false;
    });
    raiz.querySelector('[data-cardapio-ra-garcom]').addEventListener('click', function () { alert('Garçom chamado para a Mesa 12! (protótipo)'); });
})();
