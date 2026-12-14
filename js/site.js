// Site da WGS: menu com rolagem e abas do catálogo. Sem dependências.
(function () {
  var CATS = [{"id": "farinhas", "nome": "Farinhas de trigo", "itens": [{"img": "img/produtos/farinha-de-trigo-diamante-pao-saco-de-papel.webp", "nome": "Farinha de trigo Diamante Pão, saco de papel", "emb": "25 kg"}, {"img": "img/produtos/farinha-de-trigo-diamante-pao-saco-de-rafia.webp", "nome": "Farinha de trigo Diamante Pão, saco de ráfia", "emb": "25 kg"}, {"img": "img/produtos/farinha-de-trigo-diamante-massas-rafia.webp", "nome": "Farinha de trigo Diamante Massas, ráfia", "emb": "25 kg"}, {"img": "img/produtos/farinha-de-trigo-dona-maria.webp", "nome": "Farinha de trigo Dona Maria", "emb": "25 kg e 50 kg"}, {"img": "img/produtos/farinha-de-trigo-dona-maria-extra-clara.webp", "nome": "Farinha de trigo Dona Maria Extra Clara", "emb": "25 kg"}, {"img": "img/produtos/farinha-de-trigo-dona-maria-pastel-e-massas-frescas.webp", "nome": "Farinha de trigo Dona Maria Pastel e Massas Frescas", "emb": "5 x 5 kg"}, {"img": "img/produtos/farinha-de-trigo-dona-maria-pizza.webp", "nome": "Farinha de trigo Dona Maria Pizza", "emb": "5 x 5 kg"}, {"img": "img/produtos/farinha-de-trigo-dona-maria-tradicional.webp", "nome": "Farinha de trigo Dona Maria Tradicional", "emb": "1 kg"}, {"img": "img/produtos/farinha-de-trigo-medalha-de-ouro-tradicional.webp", "nome": "Farinha de trigo Medalha de Ouro Tradicional", "emb": "25 kg"}, {"img": "img/produtos/farinha-de-trigo-medalha-de-ouro.webp", "nome": "Farinha de trigo Medalha de Ouro", "emb": "50 kg"}, {"img": "img/produtos/farinha-de-trigo-medalha-de-ouro-extra-clara.webp", "nome": "Farinha de trigo Medalha de Ouro Extra Clara", "emb": "25 kg"}, {"img": "img/produtos/farinha-de-trigo-suprema-extra-clara.webp", "nome": "Farinha de trigo Suprema Extra Clara", "emb": "25 kg"}, {"img": "img/produtos/farinha-de-trigo-suprema-premium.webp", "nome": "Farinha de trigo Suprema Premium", "emb": "25 kg"}, {"img": "img/produtos/farinha-de-trigo-dona-benta-profissional-rafia.webp", "nome": "Farinha de trigo Dona Benta Profissional, ráfia", "emb": "25 kg"}]}, {"id": "misturas", "nome": "Misturas e pré-misturas", "itens": [{"img": "img/produtos/mistura-para-bolo-dona-benta-profissional-chocolate.webp", "nome": "Mistura para bolo Dona Benta Profissional, chocolate", "emb": "5 kg"}, {"img": "img/produtos/mistura-para-bolo-dona-benta-profissional-coco.webp", "nome": "Mistura para bolo Dona Benta Profissional, coco", "emb": "5 kg"}, {"img": "img/produtos/mistura-para-bolo-dona-benta-profissional-laranja.webp", "nome": "Mistura para bolo Dona Benta Profissional, laranja", "emb": "5 kg"}, {"img": "img/produtos/mistura-para-bolo-dona-benta-profissional-neutro.webp", "nome": "Mistura para bolo Dona Benta Profissional, neutro", "emb": "5 kg"}, {"img": "img/produtos/battermix-chocolate-para-bolos-e-tortas-caixa-com-2-pacotes.webp", "nome": "Battermix Chocolate para bolos e tortas, caixa com 2 pacotes", "emb": "2 x 5 kg"}, {"img": "img/produtos/battermix-cake-neutro-para-bolos-e-tortas-caixa-com-2.webp", "nome": "Battermix Cake Neutro para bolos e tortas, caixa com 2 pacotes", "emb": "2 x 5 kg"}, {"img": "img/produtos/mix-para-pao-de-queijo-paraguassu.webp", "nome": "Mix para pão de queijo Paraguassu", "emb": "1 kg"}]}, {"id": "margarinas", "nome": "Margarinas e gorduras", "itens": [{"img": "img/produtos/margarina-80-lipidios-elogiata-balde.webp", "nome": "Margarina 80% lipídios Elogiata, balde", "emb": "15 kg"}, {"img": "img/produtos/margarina-medalha-de-ouro-80-balde.webp", "nome": "Margarina Medalha de Ouro 80%, balde", "emb": "15 kg"}, {"img": "img/produtos/oleo-de-algodao-elogiata-balde.webp", "nome": "Óleo de algodão Elogiata, balde", "emb": "14,5 kg / 15,8 L"}, {"img": "img/produtos/oleo-de-algodao-elogiata-garrafa-pet.webp", "nome": "Óleo de algodão Elogiata, garrafa PET", "emb": "5,1 L"}]}, {"id": "fermentos", "nome": "Fermentos e melhoradores", "itens": [{"img": "img/produtos/fermento-biologico-seco-instantaneo-angest-doce.webp", "nome": "Fermento biológico seco instantâneo Angest Doce", "emb": "500 g"}, {"img": "img/produtos/melhorador-em-po-adipan-caixa-com-10-pacotes.webp", "nome": "Melhorador em pó Adipan, caixa com 10 pacotes", "emb": "10 x 1 kg"}, {"img": "img/produtos/amido-de-milho-amilogill-2100.webp", "nome": "Amido de milho Amilogill 2100", "emb": "25 kg"}]}, {"id": "natal", "nome": "Natal e panetone", "itens": [{"img": "img/produtos/mistura-para-panetone-com-gemas-e-sal-adinor-pasta.webp", "nome": "Mistura para panetone com gemas e sal Adinor, pasta", "emb": "10 kg"}]}, {"id": "outros", "nome": "Outros", "itens": [{"img": "img/produtos/acucar-cristal-caete.webp", "nome": "Açúcar cristal Caeté", "emb": "1 kg"}, {"img": "img/produtos/chipshow-gotas-sabor-chocolate-ao-leite-harald-top.webp", "nome": "Chipshow gotas sabor chocolate ao leite Harald (Top)", "emb": "1,01 kg"}, {"img": "img/produtos/catchup-tambau-bombona.webp", "nome": "Catchup Tambaú, bombona", "emb": "3,4 kg"}, {"img": "img/produtos/creme-de-goiabada-tambau-balde.webp", "nome": "Creme de goiabada Tambaú, balde", "emb": "4,8 kg"}, {"img": "img/produtos/goiabada-cremosa-maringa-balde.webp", "nome": "Goiabada cremosa Maringá, balde", "emb": "4,6 kg"}, {"img": "img/produtos/doce-de-leite-tradicional-itambe-food-service-lata.webp", "nome": "Doce de leite tradicional Itambé Food Service, lata", "emb": "5 kg"}, {"img": "img/produtos/leite-condensado-semidesnatado-piracanjuba-food-service-bag.webp", "nome": "Leite condensado semidesnatado Piracanjuba Food Service, bag", "emb": "4 x 5 kg"}, {"img": "img/produtos/coco-em-flocos-umido-e-adocado-paraguassu.webp", "nome": "Coco em flocos úmido e adoçado Paraguassu", "emb": "1 kg"}, {"img": "img/produtos/coco-ralado-umido-e-adocado-paraguassu.webp", "nome": "Coco ralado úmido e adoçado Paraguassu", "emb": "1 kg"}]}];
  var ST = {"tabOn": "display: inline-flex; align-items: center; gap: 8px; min-height: 48px; box-sizing: border-box; padding: 0 18px; border-radius: 999px; border: 2px solid #20405C; background: #20405C; color: #FFFFFF; font-family: inherit; font-size: 16px; font-weight: 700; cursor: pointer", "tabOff": "display: inline-flex; align-items: center; gap: 8px; min-height: 48px; box-sizing: border-box; padding: 0 18px; border-radius: 999px; border: 2px solid #CDAB6F; background: #FFFFFF; color: #20405C; font-family: inherit; font-size: 16px; font-weight: 700; cursor: pointer", "qtdOn": "font-weight: 500; opacity: 0.85", "qtdOff": "font-weight: 500; color: #8A6629", "fig": "margin: 0; background: #FFFFFF; border: 1px solid #E3E8ED; border-radius: 16px; overflow: hidden; display: flex; flex-direction: column", "img": "width: 100%; aspect-ratio: 1 / 1; object-fit: contain; display: block; background: #F7F7F7", "cap": "padding: 14px 16px 16px; display: flex; flex-direction: column; gap: 6px; flex: 1", "nome": "font-weight: 700; font-size: 15px; line-height: 1.35; color: #20405C", "emb": "font-size: 14px; color: #4A5A68; margin-top: auto"};

  function irPara(id) {
    var el = document.getElementById(id);
    if (!el) return;
    var reduz = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduz ? 'auto' : 'smooth', block: 'start' });
  }
  document.querySelectorAll('[data-ir]').forEach(function (b) {
    b.addEventListener('click', function (e) { e.preventDefault(); irPara(b.getAttribute('data-ir')); });
  });

  var tabs = document.getElementById('cat-tabs');
  var grid = document.getElementById('cat-grid');
  if (!tabs || !grid) return;

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    (kids || []).forEach(function (c) { n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }

  function mostrar(id, foco) {
    var sel = CATS.filter(function (c) { return c.id === id; })[0] || CATS[0];
    tabs.innerHTML = '';
    CATS.forEach(function (c) {
      var on = c.id === sel.id;
      var b = el('button', {
        type: 'button', role: 'tab', id: 'tab-' + c.id, 'aria-selected': on ? 'true' : 'false',
        'aria-controls': 'cat-grid', tabindex: on ? '0' : '-1', style: on ? ST.tabOn : ST.tabOff
      }, [c.nome + ' ', el('span', { style: on ? ST.qtdOn : ST.qtdOff }, [String(c.itens.length)])]);
      b.addEventListener('click', function () { mostrar(c.id, true); });
      b.addEventListener('keydown', function (e) {
        var i = CATS.indexOf(c), j = i;
        if (e.key === 'ArrowRight') j = (i + 1) % CATS.length;
        else if (e.key === 'ArrowLeft') j = (i - 1 + CATS.length) % CATS.length;
        else return;
        e.preventDefault(); mostrar(CATS[j].id, true);
      });
      tabs.appendChild(b);
    });
    grid.setAttribute('aria-labelledby', 'tab-' + sel.id);
    grid.innerHTML = '';
    sel.itens.forEach(function (p) {
      grid.appendChild(el('figure', { style: ST.fig }, [
        el('img', { src: p.img, alt: p.nome, loading: 'lazy', width: '400', height: '400', style: ST.img }),
        el('figcaption', { style: ST.cap }, [
          el('span', { style: ST.nome }, [p.nome]),
          el('span', { style: ST.emb }, [p.emb])
        ])
      ]));
    });
    if (foco) document.getElementById('tab-' + sel.id).focus();
  }
  mostrar('farinhas', false);
})();

/* Carrossel do topo: troca a imagem a cada 4 segundos. */
(function () {
  var box = document.querySelector('.carrossel');
  var pontos = document.querySelector('.carrossel-pontos');
  if (!box || !pontos) return;
  var slides = Array.prototype.slice.call(box.querySelectorAll('.slide'));
  if (slides.length < 2) return;
  var atual = 0, timer = null, pausado = false;
  var reduzir = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var botoes = slides.map(function (img, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', 'Mostrar imagem ' + (i + 1) + ' de ' + slides.length + ': ' + img.alt);
    b.addEventListener('click', function () { ir(i); reiniciar(); });
    pontos.appendChild(b);
    return b;
  });
  function ir(i) {
    slides[atual].classList.remove('ativo');
    slides[atual].setAttribute('aria-hidden', 'true');
    botoes[atual].removeAttribute('aria-current');
    atual = (i + slides.length) % slides.length;
    var img = slides[atual];
    img.removeAttribute('loading');
    img.classList.add('ativo');
    img.removeAttribute('aria-hidden');
    botoes[atual].setAttribute('aria-current', 'true');
  }
  function proximo() { if (!pausado && !document.hidden) ir(atual + 1); }
  function reiniciar() {
    if (reduzir) return;
    clearInterval(timer);
    timer = setInterval(proximo, 4000);
  }
  botoes[0].setAttribute('aria-current', 'true');
  var moldura = box.parentNode;
  moldura.addEventListener('mouseenter', function () { pausado = true; });
  moldura.addEventListener('mouseleave', function () { pausado = false; });
  moldura.addEventListener('focusin', function () { pausado = true; });
  moldura.addEventListener('focusout', function () { pausado = false; });
  reiniciar();
})();


/* Barra do topo: fica presa ao rolar, um pouco mais baixa, e vira menu de três linhas no celular. */
(function () {
  var barra = document.getElementById('barra');
  if (!barra) return;
  var menu = barra.querySelector('.barra-menu');
  var nav = document.getElementById('menu-principal');
  function aoRolar() { barra.classList.toggle('rolou', window.scrollY > 40); }
  window.addEventListener('scroll', aoRolar, { passive: true });
  aoRolar();
  if (!menu || !nav) return;
  function abrir(sim) {
    nav.classList.toggle('aberto', sim);
    menu.setAttribute('aria-expanded', sim ? 'true' : 'false');
    menu.setAttribute('aria-label', sim ? 'Fechar menu' : 'Abrir menu');
  }
  menu.addEventListener('click', function () { abrir(menu.getAttribute('aria-expanded') !== 'true'); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) abrir(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { abrir(false); menu.focus(); }
  });
})();
