  // ---- ajuste aqui ----
  const WHATS_JADE = '5598999012270'; // 28/12: WhatsApp da Jade, a pedido dela (antes ia para a Kadna)
  const MSG_WHATS = 'Olá! Vi a proposta do Programa Jade Responde e quero saber como entrar no programa.';
  const LINK_APLICACAO = '';   // link da aplicação (versão da bio) — a definir

  // Modo: ?origem=bio esconde o valor e leva para a aplicação
  const params = new URLSearchParams(location.search);
  function aplicarModo(m) {
    document.body.classList.toggle('bio', m === 'bio');
    document.querySelectorAll('.modo button').forEach(b => b.classList.toggle('on', b.dataset.modo === m));
  }
  aplicarModo('bio');  // 30/10: sem valor na página; todo mundo vai para a aplicação (o modo Kadna fica guardado)
  document.querySelectorAll('.modo button').forEach(b => b.addEventListener('click', () => aplicarModo(b.dataset.modo)));

  const btW = document.getElementById('btWhats');
  if (WHATS_JADE) btW.href = 'https://api.whatsapp.com/send?phone=' + WHATS_JADE + '&text=' + encodeURIComponent(MSG_WHATS);
  // o botão do topo desce até o botão do convite, que fica no meio da tela
  document.querySelector('.botao-topo').addEventListener('click', e => { e.preventDefault(); btW.scrollIntoView({ behavior: 'smooth', block: 'center' }); });
  if (LINK_APLICACAO) document.getElementById('btAplicacao').href = LINK_APLICACAO;

  // A minha jornada em fotos: setas, pontinhos e arrastar com o dedo
  const car = document.getElementById('carrossel');
  const slides = [...car.querySelectorAll('.slide')];
  const pontos = document.getElementById('pontos');
  slides.forEach(() => pontos.appendChild(document.createElement('i')));
  let slideAtual = 0;
  function marcarSlide(k) { slideAtual = k; slides.forEach((s, j) => s.classList.toggle('atual', j === k)); [...pontos.children].forEach((p, j) => p.classList.toggle('on', j === k)); }
  function irPara(k) { k = Math.max(0, Math.min(slides.length - 1, k)); car.scrollTo({ left: slides[k].offsetLeft - car.offsetLeft, behavior: 'smooth' }); marcarSlide(k); }
  document.querySelectorAll('.seta[data-dir]').forEach(b => b.addEventListener('click', () => irPara(slideAtual + +b.dataset.dir)));
  car.addEventListener('scroll', () => { clearTimeout(car.t); car.t = setTimeout(() => {
    let melhor = 0; slides.forEach((s, j) => { if (Math.abs(s.offsetLeft - car.offsetLeft - car.scrollLeft) < Math.abs(slides[melhor].offsetLeft - car.offsetLeft - car.scrollLeft)) melhor = j; });
    marcarSlide(melhor);
  }, 120); }, { passive: true });
  marcarSlide(0);

  // Os textões no direct: setas e pontinhos, um print por vez
  const tx = document.querySelector('.textoes'), prints = [...tx.querySelectorAll('img')], pontosT = document.getElementById('pontosTextoes');
  prints.forEach(() => pontosT.appendChild(document.createElement('i')));
  let printAtual = 0;
  function marcarPrint(k) { printAtual = k; [...pontosT.children].forEach((p, j) => p.classList.toggle('on', j === k)); }
  function irParaPrint(k) { k = Math.max(0, Math.min(prints.length - 1, k)); tx.scrollTo({ left: prints[k].offsetLeft - tx.offsetLeft - 4, behavior: 'smooth' }); marcarPrint(k); }
  document.querySelectorAll('.seta[data-t]').forEach(b => b.addEventListener('click', () => irParaPrint(printAtual + +b.dataset.t)));
  tx.addEventListener('scroll', () => { clearTimeout(tx.t); tx.t = setTimeout(() => {
    const fim = tx.scrollLeft + tx.clientWidth >= tx.scrollWidth - 4;
    let melhor = 0; prints.forEach((s, j) => { if (Math.abs(s.offsetLeft - tx.offsetLeft - tx.scrollLeft) < Math.abs(prints[melhor].offsetLeft - tx.offsetLeft - tx.scrollLeft)) melhor = j; });
    marcarPrint(fim ? prints.length - 1 : melhor);
  }, 120); }, { passive: true });
  marcarPrint(0);


  // Rascunho: versões da frase de abertura
  const SUBS = [
    'Uma jornada ao meu lado para transformar o que você sabe em produtos autorais, um conteúdo que comunica a sua mensagem única e um setor de vendas que não depende do algoritmo.',
    'Em 12 semanas ao meu lado, você transforma o que sabe em produtos autorais, um conteúdo que comunica a sua mensagem única e um setor de vendas que não depende do algoritmo.',
    'Uma jornada ao meu lado para transformar o que você sabe em produtos autorais, uma comunicação que conecta e um setor de vendas que não depende dos números das redes sociais.'
  ];
  document.querySelectorAll('#testeSub button').forEach(b => b.addEventListener('click', () => {
    document.getElementById('subAbertura').textContent = SUBS[+b.dataset.i];
    document.querySelectorAll('#testeSub button').forEach(x => x.classList.toggle('on', x === b));
  }));



  // Rascunho: trocar a foto do topo (todas ficam em preto e branco)
  document.querySelectorAll('.troca-foto button').forEach(b => b.addEventListener('click', () => {
    const img = document.getElementById('fotoTopo');
    img.src = 'fotos/' + b.dataset.foto; img.style.objectPosition = b.dataset.pos || '';
    document.querySelectorAll('.troca-foto button').forEach(x => x.classList.toggle('on', x === b));
  }));

  // Jornada da Guerreira: a bola laranja desce pela linha e cada etapa entra de baixo para cima
  document.documentElement.classList.add('anima');  // sem script, os cartões aparecem parados
  const linha = document.getElementById('linhaJornada');
  const feito = document.getElementById('feito');
  const bolaGuia = document.getElementById('bolaGuia');
  const paradas = [...linha.querySelectorAll('.parada')];
  const io = new IntersectionObserver((itens) => itens.forEach(it => {
    if (it.isIntersecting) { it.target.classList.add('visivel'); io.unobserve(it.target); }
  }), { rootMargin: '0px 0px -12% 0px' });
  paradas.forEach(p => io.observe(p));
  document.querySelectorAll('.passo').forEach(p => io.observe(p));  // os Campos do desafio também sobem ao aparecer
  const troca = linha.querySelector('.parada.troca');
  function moverBola() {
    const r = linha.getBoundingClientRect();
    const alvo = innerHeight * 0.6;               // a bola fica a 60% da altura da tela
    const y = Math.max(0, Math.min(r.height, alvo - r.top));
    feito.style.height = y + 'px';
    feito.style.setProperty('--alt', r.height + 'px');
    const t = troca.getBoundingClientRect();
    feito.style.setProperty('--corte', (t.top + t.height / 2 - r.top) + 'px');
    bolaGuia.style.top = y + 'px';
    paradas.forEach(p => {
      const no = p.querySelector('.no');
      const meio = no.getBoundingClientRect().top + 13 - r.top;
      p.classList.toggle('acesa', y >= meio);
    });
  }
  addEventListener('scroll', moverBola, { passive: true });
  addEventListener('resize', moverBola);
  moverBola();
