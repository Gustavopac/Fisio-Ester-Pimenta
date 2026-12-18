
(() => {
  'use strict';

  const c = window.ESTER_CONFIG;

  const wa = (message = c.mensagem) =>
    `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(message)}`;

  document.querySelectorAll('[data-wa]').forEach(a => {
    a.href = wa(a.dataset.waMessage || c.mensagem);
  });

  document.querySelectorAll('[data-instagram]').forEach(a => {
    a.href = c.instagram;
  });

  document.querySelectorAll('[data-logo]').forEach(img => {
    if (c.logo) {
      img.addEventListener('error', () => {
        if (!img.src.endsWith('/assets/logo.svg')) {
          img.src = 'assets/logo.svg';
        }
      }, { once: true });

      img.src = c.logo;
    }
  });

  document.querySelectorAll('[data-crefito]').forEach(el => {
    el.textContent = c.crefito;
  });

  const photo = document.querySelector('[data-photo]');

  if (c.foto && photo) {
    photo.addEventListener('load', () => {
      photo.hidden = false;
      document.querySelector('.hero-art').hidden = true;
    }, { once: true });

    photo.src = c.foto;
  }

  const list = document.getElementById('clinic-list');

  const element = (tag, cls, text) => {
    const e = document.createElement(tag);

    if (cls) e.className = cls;
    if (text) e.textContent = text;

    return e;
  };

  const link = (text, url, cls) => {
    const a = element('a', cls, text);

    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';

    return a;
  };

  /* ==========================================
     AVALIAÇÕES DO GOOGLE
     ========================================== */

  if (c.google) {
    document.querySelectorAll('[data-google]').forEach(a => {
      a.href = c.google.url;
    });

    const fields = {
      'data-rating': c.google.nota,
      'data-review-total': c.google.total,
      'data-review-date': c.google.data
    };

    Object.entries(fields).forEach(([key, value]) => {
      document.querySelectorAll(`[${key}]`).forEach(el => {
        el.textContent = value;
      });
    });

    const stars = document.querySelector('.rating-stars');

    if (stars) {
      const score = Math.max(
        0,
        Math.min(
          5,
          Number(String(c.google.nota).replace(',', '.')) || 0
        )
      );

      stars.textContent =
        '★'.repeat(Math.round(score)) +
        '☆'.repeat(5 - Math.round(score));

      stars.setAttribute(
        'aria-label',
        `${c.google.nota} de 5 estrelas`
      );
    }
  }

  /* ==========================================
     DEPOIMENTOS REAIS - PRÉVIA PRIVADA
     Não publique este arquivo com registros
     ainda não autorizados pelas pacientes.
     ========================================== */

  const depoimentos = [
    {
      autor: 'Luciane Arruda',
      texto: 'Ester, passando para agradecer por todos seu profissionalismo,atendimento e competência. O tratamento fez toda diferença em minha qualidade de vida. Recomendo de olhos fechados. Você me ajudou mais do q imagina. Bjos',
      estrelas: 5,
      autorizado: false,
      identificacaoAutorizada: false
    },
    {
      autor: 'Ana Clara Rodrigues',
      texto: 'Ótima profissional, atendimento de excelência, Ester é muito cuidado e atenciosa, me deixou a vontade durante todo o tratamento.',
      estrelas: 5,
      autorizado: false,
      identificacaoAutorizada: false
    },
    {
      autor: 'Dafiny Diniz',
      texto: 'Ester é uma ótima profissional, muito carismática! Fiz a fisioterapia durante minha gestação e me ajudou muito durante meu parto normal! Inclusive as médicas durante o parto parabenizaram a fisioterapeuta pelo excelente trabalho! Foi fundamental para a hora do parto',
      estrelas: 5,
      autorizado: false,
      identificacaoAutorizada: false
    },
    {
      autor: 'Gabriele Porto',
      texto: 'Atendimento maravilhoso, a Ester é uma excelente profissional, muito atenciosa e paciente, recomendo demais.',
      estrelas: 5,
      autorizado: false,
      identificacaoAutorizada: false
    },
    {
      autor: 'Tayná Cunha',
      texto: 'Gostaria de agradecer pelo seu atendimento atencioso, cuidadoso e acolhedor.\n\nEm um momento tão delicado e especial como a gestação, faz toda a diferença ser cuidada com tanto carinho, respeito e atenção. Você tornou esse momento mais tranquilo, leve e especial.\n\nMuito obrigada por todo cuidado, carinho e dedicação. Sou muito grata por você ter feito parte desse momento tão importante da minha vida! 💗',
      estrelas: 5,
      autorizado: false,
      identificacaoAutorizada: false
    },
    {
      autor: 'Giovana Moreira',
      texto: 'Não tenho palavras suficientes para expressar minha gratidão à Dra. Ester. Tive vaginismo e, desde a nossa primeira consulta, fui acolhida com muito carinho e respeito.\nDurante todo o tratamento, a Dra. Ester foi extremamente cuidadosa, respeitosa e atenciosa em cada intervenção, sempre esclarecendo minhas dúvidas e me deixando segura durante o processo.\nFinalizei o acompanhamento com o resultado que tanto buscava e posso dizer que sou muito feliz por ter encontrado uma profissional tão competente, humana e acolhedora. Levarei comigo muita gratidão por todo o cuidado que recebi! 💗',
      estrelas: 5,
      autorizado: false,
      identificacaoAutorizada: false
    },
    {
      autor: 'Marinna Caldareli',
      texto: 'A Dra. Ester é uma profissional de excelência! Extremamente atenciosa, competente e acolhedora. Me acompanhou durante toda a gestação com a fisioterapia pélvica, me dando todo o suporte necessário para que eu tivesse um parto normal seguro e positivo. E o cuidado continuou no pós-parto, com o trabalho de recuperação da diástase e fortalecimento da musculatura pélvica. Sou muito grata por todo o acompanhamento e carinho. Uma profissional espetacular, que recomendo de olhos fechados! 💗',
      estrelas: 5,
      autorizado: false,
      identificacaoAutorizada: false
    },
    {
      autor: 'Hellen Nogueira',
      texto: 'Desde a avaliação, a Esther foi completamente acolhedora, esclareceu minhas dúvidas, explicou como seria o tratamento, super detalhista..Fiquei com muito receio de começar o tratamento, mas com esse primeiro contato me senti muitooo confortável. As sessões eram super tranquilas, engraçadas e me senti muito acolhida em todas as sessões por toda a equipe. Finalizei o tratamento muitooo feliz, grata por ter solucionado um problema que tinha a muitooo tempo. Quem precisa de uma fisioterapeuta pelvica, pode ir de olhos fechados na Esther!!!',
      estrelas: 5,
      autorizado: false,
      identificacaoAutorizada: false
    },
    {
      autor: 'Thayane Fonseca',
      texto: 'A Ester é uma profissional incrível! Minha primeira gestação foi acompanhada por ela, e foi extremamente essencial para mim o acompanhamento de uma profissional tão qualificada, competente e que me guiou com as melhores orientações para meu parto e preparo durante a gestação, me ensinando sobre o fortalecimento do assoalho pélvico, e também ate a forma correta de respirar no momento do parto. E ate aprendi com ela, que quem opta por um parto via cesária, as orientações dos exercícios pélvico contribuem para uma recuperação mais rápida. Acho extremamente fundamental a realização da fisioterapia pelvica, ainda mais quando temos uma profissional tão experiente, capacitada e que inclusive foi muito flexível com os horários para que coincide com minha rotina de trabalho. Super recomendo a Ester, e sou eternamente grata pelos ensinamentos dela fazerem parte desse momento tão importante e especial da minha vida.',
      estrelas: 5,
      autorizado: false,
      identificacaoAutorizada: false
    },
    {
      autor: 'Bruna Neves',
      texto: 'Procurei o espaço enquanto estava gestante. Fui orientada pelo medico obstetra. Fui com um pouco de receio pois era algo novo pra mim, porém a Ester desde a primeira consulta me passou muita tranquilidade. E ao longo das semanas aprendi os exercícios que me ajudariam no meu objetivo que era ter um parto normal. E por fim consegui alcançar esse objetivo.\nEu super recomendo quem tiver precisando de fisioterapia pélvica ir lá. A Ester é uma querida, uma ótima profissional, explica tudo direitinho e passa tranquilidade. E tambem tem a Marcela e a Bianca que nos auxiliam com muito carinho. Super indico !!!',
      estrelas: 5,
      autorizado: false,
      identificacaoAutorizada: false
    },
    {
      autor: 'Jennyffer Paiva',
      texto: 'A Ester foi uma profissional muito importante durante a minha gestação. Ela é atenciosa, cuidadosa, tem carinho em explicar tudo nas sessões de Fisioterapia Pélvica e escuta o paciente. A partir das suas orientações eu consegui passar por um parto mais tranquilo e uma recuperação perfeita.',
      estrelas: 5,
      autorizado: false,
      identificacaoAutorizada: false
    },
    {
      autor: 'Ramona Vieira',
      texto: 'Venho avaliar a Ester como excelwnte profissional. Dedicada e principalmente sabe exatamente exercer a profissao.\nAtenciosa, entende onde voce precisa de apoio e age com exatidao.\nEm anos nunca encontrei uma fisioteraupeuta neste nivel de profissionalismo.\nConseguiu me encorajar a continuar meu processo.\nIndico sem sombra de duvidas.\nQue Deus a abençoe.',
      estrelas: 5,
      autorizado: false,
      identificacaoAutorizada: false
    }
  ];

  const previaLocal = true;

  const testimonials = document.getElementById('testimonial-list');

  if (testimonials && testimonials.closest('#avaliacoes')) {

    const section = testimonials.closest('#avaliacoes');
    const panel = testimonials.closest('.review-panel');
    const carousel = element('div', 'review-carousel');

    carousel.id = 'testimonial-carousel';
    carousel.setAttribute('role', 'region');
    carousel.setAttribute('aria-roledescription', 'carrossel');
    carousel.setAttribute('aria-label', 'Avaliações do Google');

    carousel.hidden = true;

    panel.after(carousel);

    testimonials.className = 'review-slides';
    testimonials.hidden = false;
    testimonials.setAttribute('aria-live', 'polite');
    testimonials.setAttribute('aria-atomic', 'true');

    carousel.innerHTML = `
      <p id="review-preview-note"
         class="review-preview-note" hidden>
      </p>

      <div class="review-controls" id="review-controls" hidden>

        <button type="button"
                class="review-arrow"
                id="review-prev"
                aria-label="Avaliação anterior"
                aria-controls="testimonial-list">
          ‹
        </button>

        <div class="review-dots"
             id="review-dots"
             role="group"
             aria-label="Selecionar avaliação">
        </div>

        <button type="button"
                class="review-arrow"
                id="review-next"
                aria-label="Próxima avaliação"
                aria-controls="testimonial-list">
          ›
        </button>

      </div>

      <button type="button"
              class="review-pause"
              id="review-pause" hidden>
        Pausar rotação automática
      </button>

      <div class="review-cta">

        <p>Pronta para cuidar da sua saúde pélvica?</p>

        <a class="button review-wa"
           target="_blank"
           rel="noopener noreferrer">

          <svg class="icon" aria-hidden="true">
            <use href="#wa"/>
          </svg>

          Agendar minha avaliação

        </a>

      </div>
    `;

    carousel.querySelector('.review-wa').href = wa();

    carousel
      .querySelector('#review-preview-note')
      .after(testimonials);

    /* ==========================================
       CSS EXCLUSIVO DA SEÇÃO DE AVALIAÇÕES
       Não altera as outras partes do site.
       ========================================== */

    const style = document.createElement('style');

    style.textContent = `

      #avaliacoes .review-pause,
      #avaliacoes .review-cta {
        display: none !important;
}

      #avaliacoes.reviews-carousel-active {
        background: #ffffff;
      }

      #avaliacoes.reviews-carousel-active .review-panel,
      #avaliacoes.reviews-carousel-active .rating-card {
        background: #ffffff;
      }

      #avaliacoes .review-carousel {
        margin: 34px auto 0;
        max-width: 1120px;
        font-family: var(--sans);
      }

      #avaliacoes .google-review-card {
        background: #ffffff;
        font-family: var(--sans);
        color: var(--ink);
        border: 1px solid var(--line);
        border-radius: 25px;
        padding: clamp(22px, 4vw, 36px);
        min-height: 255px;
        box-shadow: 0 4px 0 #392c3208;
        overflow-wrap: anywhere;
      }

      #avaliacoes .google-review-header {
        display: flex;
        gap: 15px;
        align-items: center;
        margin-bottom: 15px;
      }

      #avaliacoes .review-avatar {
        display: grid;
        place-items: center;
        width: 55px;
        height: 55px;
        flex: 0 0 55px;
        border-radius: 50%;
        background: linear-gradient(
          135deg,
          var(--rose-dark),
          var(--rose)
        );
        color: #ffffff;
        font: 600 22px var(--sans);
      }

      #avaliacoes .review-author-info strong,
      #avaliacoes .review-author-info small {
        display: block;
      }

      #avaliacoes .review-author-info strong {
        font-size: 17px;
        color: var(--ink);
      }

      #avaliacoes .review-author-info small {
        color: var(--muted);
        font-size: 14px;
      }

      #avaliacoes .google-review-stars {
        color: #b57b12;
        font-size: 23px;
        letter-spacing: 3px;
        margin: 0 0 8px;
      }

      #avaliacoes .google-review-card blockquote {
        margin: 0 0 20px;
        color: var(--ink);
        font-family: var(--sans);
        font-style: normal;
        font-weight: 400;
        font-size: 16px;
        line-height: 1.7;
        white-space: pre-wrap;
      }

      #avaliacoes .google-review-footer {
        border-top: 1px solid var(--line);
        padding-top: 14px;
        color: var(--muted);
      }

      #avaliacoes .google-review-source {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        font-size: 14px;
      }

      #avaliacoes .google-review-source:hover {
        text-decoration: underline;
      }

      #avaliacoes .google-review-source .google-g {
        font-size: 19px;
      }

      #avaliacoes .review-controls {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 16px;
        margin-top: 28px;
      }

      #avaliacoes .review-arrow {
        display: grid;
        place-items: center;
        width: 50px;
        height: 50px;
        flex: 0 0 50px;
        border: 1px solid #b9828d;
        color: var(--rose-dark);
        background: #ffffff;
        border-radius: 50%;
        font-size: 32px;
        line-height: 1;
        cursor: pointer;
      }

      #avaliacoes .review-arrow:hover {
        background: var(--blush);
      }

      #avaliacoes .review-dots {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: 2px;
      }

      #avaliacoes .review-dot {
        display: grid;
        place-items: center;
        width: 24px;
        height: 30px;
        border: 0;
        padding: 0;
        background: transparent;
        cursor: pointer;
      }

      #avaliacoes .review-dot::after {
        content: '';
        width: 9px;
        height: 9px;
        border-radius: 20px;
        background: #d4b4bd;
      }

      #avaliacoes .review-dot[aria-current="true"]::after {
        width: 23px;
        background: var(--rose-dark);
      }

      #avaliacoes .review-cta {
        text-align: center;
        margin: 36px auto 0;
      }

      #avaliacoes .review-cta p {
        font-size: 19px;
        margin-bottom: 18px;
      }

      #avaliacoes .review-cta .review-wa {
        background: #167d50;
        padding: 17px 28px;
        box-shadow: 0 8px 24px #167d5025;
        font-size: 16px;
      }

      #avaliacoes .review-cta .review-wa:hover {
        background: #11623e;
      }

      #avaliacoes .review-preview-note {
        text-align: center;
        margin-bottom: 12px;
        font-size: 13px;
        color: var(--rose-dark);
      }

      #avaliacoes .review-pause {
        display: block;
        margin: 10px auto 0;
        background: transparent;
        color: var(--rose-dark);
        border: 0;
        padding: 5px 12px;
        text-decoration: underline;
        cursor: pointer;
        font-size: 13px;
      }

      @media (max-width: 600px) {

        #avaliacoes .google-review-card {
          border-radius: 18px;
          min-height: 0;
        }

        #avaliacoes .review-controls {
          gap: 7px;
        }

        #avaliacoes .review-arrow {
          width: 44px;
          height: 44px;
          flex-basis: 44px;
        }

        #avaliacoes .review-cta p {
          font-size: 17px;
        }

      }

    `;

    document.head.append(style);

    const preview =
      location.protocol === 'file:' &&
      previaLocal === true;

    document.getElementById('review-preview-note').hidden =
      !preview;

    const reviews = depoimentos.filter(item =>
      item &&
      (preview || item.autorizado === true) &&
      typeof item.texto === 'string' &&
      item.texto.trim() &&
      Number.isInteger(item.estrelas) &&
      item.estrelas >= 1 &&
      item.estrelas <= 5
    );

    const controls = document.getElementById('review-controls');
    const dots = document.getElementById('review-dots');

    let current = 0;

    const render = (index) => {

      current = (index + reviews.length) % reviews.length;

      const item = reviews[current];

      const author =
        (preview || item.identificacaoAutorizada === true) &&
        typeof item.autor === 'string' &&
        item.autor.trim()
          ? item.autor.trim()
          : 'Identidade preservada';

      const card = element('article', 'google-review-card');

      card.setAttribute(
        'aria-label',
        `Avaliação ${current + 1} de ${reviews.length}`
      );

      const header = element('div', 'google-review-header');

      const avatar = element(
        'span',
        'review-avatar',
        author === 'Identidade preservada'
          ? '•'
          : Array.from(author)[0].toLocaleUpperCase('pt-BR')
      );

      avatar.setAttribute('aria-hidden', 'true');

      const info = element('div', 'review-author-info');

      info.append(
        element('strong', '', author),
        element('small', '', 'Avaliação do Google')
      );

      header.append(avatar, info);

      const stars = element(
        'div',
        'google-review-stars',
        '★'.repeat(item.estrelas) +
        '☆'.repeat(5 - item.estrelas)
      );

      stars.setAttribute(
        'aria-label',
        `${item.estrelas} de 5 estrelas`
      );

      const quote = element(
        'blockquote',
        '',
        item.texto
      );

      const footer = element('div', 'google-review-footer');

      const source = link(
        'Ver no Google Maps',
        c.google.url,
        'google-review-source'
      );

      const g = element('span', 'google-g', 'G');

      g.setAttribute('aria-hidden', 'true');

      source.prepend(g);
      footer.append(source);

      card.append(header, stars, quote, footer);

      testimonials.replaceChildren(card);

      Array.from(dots.children).forEach((dot, i) => {

        if (i === current) {
          dot.setAttribute('aria-current', 'true');
        } else {
          dot.removeAttribute('aria-current');
        }

      });

    };

    if (reviews.length) {

      reviews.forEach((_, i) => {

        const dot = element('button', 'review-dot');

        dot.type = 'button';

        dot.setAttribute(
          'aria-label',
          `Mostrar avaliação ${i + 1}`
        );

        dot.addEventListener('click', () => render(i));

        dots.append(dot);

      });

      document
        .getElementById('review-prev')
        .addEventListener('click', () => render(current - 1));

      document
        .getElementById('review-next')
        .addEventListener('click', () => render(current + 1));

      const pause = document.getElementById('review-pause');

      if (reviews.length > 1) {

        let paused = window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches;

        let hovered = false;

        const sync = () => {

          pause.textContent = paused
            ? 'Ativar rotação automática'
            : 'Pausar rotação automática';

          testimonials.setAttribute(
            'aria-live',
            paused ? 'polite' : 'off'
          );

        };

        pause.hidden = false;

        pause.addEventListener('click', () => {
          paused = !paused;
          sync();
        });

        carousel.addEventListener('mouseenter', () => {
          hovered = true;
        });

        carousel.addEventListener('mouseleave', () => {
          hovered = false;
        });

        controls.addEventListener('click', () => {
          paused = true;
          sync();
        });

        window.setInterval(() => {

          if (
            !paused &&
            !hovered &&
            !document.hidden &&
            !carousel.contains(document.activeElement)
          ) {
            render(current + 1);
          }

        }, 6000);

        sync();

      }

      controls.hidden = reviews.length < 2;

      section.classList.add('reviews-carousel-active');

      carousel.hidden = false;

      render(0);

    }

  }

  if (list) {

    c.clinicas.forEach((clinic, i) => {

      const card = element('article', 'location-card');

      const top = element('div', 'location-top');

      const pin = element('span', 'location-pin');

      pin.innerHTML =
        '<svg class="icon" aria-hidden="true"><use href="#pin"/></svg>';

      top.append(
        pin,
        element('span', 'location-index', `UNIDADE 0${i + 1}`)
      );

      card.append(
        top,
        element('h3', '', clinic.nome),
        element('p', 'location-bairro', clinic.bairro),
        element('address', '', clinic.endereco)
      );

      const actions = element('div', 'location-actions');

      actions.append(
        link(
          'Agendar nesta unidade',
          wa(
            `Olá, Dra. Ester! Gostaria de informações sobre a avaliação na unidade ${clinic.nome}.`
          ),
          'button outline'
        )
      );

      if (clinic.mapa) {

        actions.append(
          link(
            'Como chegar ↗',
            clinic.mapa,
            'text-link'
          )
        );

      }

      card.append(actions);

      list.append(card);

    });

  }

  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#nav');

  if (menu && nav) {

    const close = () => {

      menu.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-label', 'Abrir menu');

      nav.classList.remove('open');

    };

    menu.addEventListener('click', () => {

      if (menu.getAttribute('aria-expanded') === 'true') {

        close();

      } else {

        menu.setAttribute('aria-expanded', 'true');
        menu.setAttribute('aria-label', 'Fechar menu');

        nav.classList.add('open');

      }

    });

    nav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', close);
    });

    document.addEventListener('keydown', e => {

      if (e.key === 'Escape') {
        close();
      }

    });

    window.addEventListener('resize', () => {

      if (window.innerWidth > 900) {
        close();
      }

    });

  }

  const year = document.getElementById('year');

  if (year) {
    year.textContent = new Date().getFullYear();
  }

})();
