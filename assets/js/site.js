/* ==========================================================================
   Atreva-se Companhia de Teatro — interações do site
   Sem dependências. Progressivo: o conteúdo funciona mesmo sem JS.
   ========================================================================== */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var WHATSAPP = '5555991643155';
  var EMAIL = 'atrevasecompanhiadeteatro@gmail.com';

  function $(selector, scope) { return (scope || doc).querySelector(selector); }
  function $$(selector, scope) { return Array.prototype.slice.call((scope || doc).querySelectorAll(selector)); }

  /* ---------- Ano no rodapé ---------- */
  var yearEl = $('#ano-atual');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Cabeçalho: estado ao rolar + link ativo ---------- */
  var header = $('.site-header');
  var toTop = $('#to-top');
  var spyLinks = $$('.nav-desktop a[data-spy]');
  var spySections = spyLinks.map(function (link) { return doc.getElementById(link.getAttribute('data-spy')); }).filter(Boolean);
  var ticking = false;

  function updateOnScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 8);
    if (toTop) toTop.classList.toggle('is-visible', y > 620);

    if (spySections.length) {
      var probe = y + (header ? header.offsetHeight : 78) + Math.min(window.innerHeight * 0.3, 220);
      var current = null;
      for (var i = 0; i < spySections.length; i++) {
        var section = spySections[i];
        if (section.offsetTop <= probe) current = section;
      }
      // Se a rolagem passou do fim da última seção monitorada (Equipe, Diário, Contato),
      // nenhum item do menu fica destacado — evita marcar "Para contratar" fora de contexto.
      var currentId = current && probe <= current.offsetTop + current.offsetHeight ? current.id : null;
      if (y + window.innerHeight >= doc.documentElement.scrollHeight - 4) {
        currentId = null;
      }
      spyLinks.forEach(function (link) {
        if (link.getAttribute('data-spy') === currentId) {
          link.setAttribute('aria-current', 'true');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }
    ticking = false;
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateOnScroll);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  updateOnScroll();

  /* ---------- Menu móvel ---------- */
  var menuToggle = $('#menu-toggle');
  var mobileNav = $('#mobile-nav');
  var lastMenuTrigger = null;

  function setMenu(open, returnFocus) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
    mobileNav.classList.toggle('is-open', open);
    doc.body.classList.toggle('menu-open', open);
    if (open) {
      mobileNav.removeAttribute('inert');
      lastMenuTrigger = doc.activeElement;
      var firstLink = $('a', mobileNav);
      if (firstLink) window.setTimeout(function () { firstLink.focus(); }, 120);
    } else {
      mobileNav.setAttribute('inert', '');
      if (returnFocus && lastMenuTrigger && typeof lastMenuTrigger.focus === 'function') {
        lastMenuTrigger.focus();
      }
    }
  }

  if (menuToggle && mobileNav) {
    mobileNav.setAttribute('inert', '');
    menuToggle.addEventListener('click', function () {
      var isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenu(!isOpen, isOpen);
    });
    $$('a', mobileNav).forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false, false); });
    });
    doc.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        event.preventDefault();
        setMenu(false, true);
      }
    });
    doc.addEventListener('click', function (event) {
      if (menuToggle.getAttribute('aria-expanded') !== 'true') return;
      if (mobileNav.contains(event.target) || menuToggle.contains(event.target)) return;
      setMenu(false, false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1120 && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false, false);
      }
    });
  }

  /* ---------- Filtros de espetáculos ---------- */
  var filterButtons = $$('.filter');
  var showItems = $$('#show-grid > li');
  var countEl = $('#filters-count');
  var moreCard = $('.show-card--more');

  function applyFilter(filter) {
    var visible = 0;
    showItems.forEach(function (item) {
      if (item === moreCard) return;
      var matches = filter === 'todos' || item.getAttribute('data-category') === filter;
      item.hidden = !matches;
      if (matches) visible++;
    });
    filterButtons.forEach(function (button) {
      var active = button.getAttribute('data-filter') === filter;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    if (countEl) {
      countEl.textContent = visible === 1 ? '1 espetáculo' : visible + ' espetáculos';
    }
  }

  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      applyFilter(button.getAttribute('data-filter'));
    });
  });
  if (filterButtons.length) applyFilter('todos');

  /* ---------- Diálogos das fichas técnicas ---------- */
  var lastDialogTrigger = null;
  var openDialog = null;

  function closeDialog(dialog) {
    if (!dialog || typeof dialog.close !== 'function') return;
    if (dialog.open) dialog.close();
  }

  function showDialog(dialog, trigger) {
    if (!dialog || typeof dialog.showModal !== 'function') return;
    if (openDialog && openDialog !== dialog) closeDialog(openDialog);
    lastDialogTrigger = trigger || doc.activeElement;
    setMenu(false, false);
    dialog.showModal();
    openDialog = dialog;
    doc.body.classList.add('dialog-open');
    var scroller = $('.show-dialog__scroll', dialog);
    if (scroller) scroller.scrollTop = 0;
  }

  doc.addEventListener('click', function (event) {
    var opener = event.target.closest ? event.target.closest('[data-dialog]') : null;
    if (opener) {
      var dialog = doc.getElementById(opener.getAttribute('data-dialog'));
      showDialog(dialog, opener);
      return;
    }

    var closer = event.target.closest ? event.target.closest('[data-close]') : null;
    if (closer) {
      var parentDialog = closer.closest('dialog');
      closeDialog(parentDialog);
      return;
    }

    // Clique no fundo escurecido (fora da caixa) fecha o diálogo
    if (event.target && event.target.matches && event.target.matches('dialog.show-dialog')) {
      closeDialog(event.target);
    }
  });

  $$('dialog.show-dialog').forEach(function (dialog) {
    dialog.addEventListener('close', function () {
      if (openDialog === dialog) openDialog = null;
      if (!openDialog) doc.body.classList.remove('dialog-open');
      if (lastDialogTrigger && doc.contains(lastDialogTrigger) && typeof lastDialogTrigger.focus === 'function') {
        var trigger = lastDialogTrigger;
        lastDialogTrigger = null;
        trigger.focus({ preventScroll: true });
      }
    });
    // Mantém o foco dentro do diálogo enquanto ele estiver aberto
    dialog.addEventListener('keydown', function (event) {
      if (event.key !== 'Tab') return;
      var focusable = $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', dialog)
        .filter(function (el) { return el.offsetWidth > 0 || el.offsetHeight > 0; });
      if (!focusable.length) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (event.shiftKey && doc.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && doc.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  });

  /* ---------- Interesse pré-preenchido no formulário ---------- */
  var interestBox = $('#form-interest');
  var interestText = $('#form-interest-text');
  var interestInput = $('#form-interest-input');
  var interestClear = $('#form-interest-clear');

  function setInterest(value) {
    if (!interestInput || !interestBox || !interestText) return;
    interestInput.value = value || '';
    if (value) {
      interestText.textContent = value;
      interestBox.hidden = false;
    } else {
      interestText.textContent = '';
      interestBox.hidden = true;
    }
  }

  function matchSubject(value) {
    var select = $('#form-assunto');
    if (!select || !value) return;
    var options = Array.prototype.slice.call(select.options);
    for (var i = 0; i < options.length; i++) {
      if (options[i].value && options[i].value.toLowerCase() === value.toLowerCase()) {
        select.value = options[i].value;
        return;
      }
    }
  }

  doc.addEventListener('click', function (event) {
    var interestBtn = event.target.closest ? event.target.closest('[data-interest]') : null;
    if (!interestBtn) return;
    event.preventDefault();
    var interest = interestBtn.getAttribute('data-interest') || '';
    var assunto = interestBtn.getAttribute('data-assunto') || '';
    setInterest(interest);
    matchSubject(assunto);

    var enclosingDialog = interestBtn.closest('dialog');
    var contact = $('#contato');
    var formPanel = $('.contact__form');
    var mensagem = $('#form-mensagem');

    function layoutTop(el) {
      var y = 0;
      while (el) { y += el.offsetTop; el = el.offsetParent; }
      return y;
    }

    function goToForm() {
      // Em telas estreitas o formulário fica abaixo dos cartões: rola direto até ele.
      // Usa a posição de layout (offsetTop) porque a animação de revelação desloca o bloco.
      var narrow = window.matchMedia && window.matchMedia('(max-width: 980px)').matches;
      var behavior = reduceMotion ? 'auto' : 'smooth';
      if (narrow && formPanel) {
        var pad = parseFloat(window.getComputedStyle(doc.documentElement).scrollPaddingTop) || 84;
        window.scrollTo({ top: Math.max(0, layoutTop(formPanel) - pad), behavior: behavior });
      } else if (contact && typeof contact.scrollIntoView === 'function') {
        contact.scrollIntoView({ behavior: behavior, block: 'start' });
      }
      if (mensagem) {
        window.setTimeout(function () {
          mensagem.focus({ preventScroll: true });
        }, reduceMotion ? 30 : 520);
      }
    }

    if (enclosingDialog) {
      // Não devolve o foco ao card de origem: isso puxaria a rolagem de volta aos espetáculos.
      lastDialogTrigger = null;
      closeDialog(enclosingDialog);
      window.setTimeout(goToForm, 80);
    } else {
      goToForm();
    }
  });

  if (interestClear) {
    interestClear.addEventListener('click', function () {
      setInterest('');
    });
  }

  /* ---------- Formulário → WhatsApp ou e-mail ---------- */
  var form = $('#contact-form');
  var statusEl = $('#form-status');
  var sendEmailBtn = $('#form-send-email');

  function setFieldError(input, message) {
    if (!input) return;
    input.setCustomValidity(message || '');
  }

  function refreshValidity(input) {
    if (!input) return;
    input.setCustomValidity('');
    if (input.id === 'form-email' && input.value.trim() && !input.checkValidity()) {
      input.setCustomValidity('Confira o e-mail digitado.');
    }
    if (input.id === 'form-fone' && input.value.trim() && input.value.replace(/\D/g, '').length < 10) {
      input.setCustomValidity('Informe o DDD e o número completo, ou deixe em branco.');
    }
  }

  function validateForm() {
    if (!form) return false;
    var firstInvalid = null;

    var nome = $('#form-nome');
    var assunto = $('#form-assunto');
    var mensagem = $('#form-mensagem');
    var email = $('#form-email');
    var fone = $('#form-fone');

    setFieldError(nome, nome.value.trim() ? '' : 'Por favor, escreva seu nome.');
    setFieldError(assunto, assunto.value ? '' : 'Escolha um assunto.');
    setFieldError(mensagem, mensagem.value.trim() ? '' : 'Conte um pouco mais sobre o que você precisa.');
    refreshValidity(email);
    refreshValidity(fone);

    var fields = [nome, email, fone, assunto, mensagem];
    fields.forEach(function (field) {
      if (field && !field.checkValidity() && !firstInvalid) firstInvalid = field;
    });

    [nome, email, assunto, mensagem].forEach(function (field) {
      var errorEl = doc.getElementById(field.id + '-erro');
      if (errorEl) errorEl.textContent = field.validationMessage || '';
    });

    if (firstInvalid) {
      firstInvalid.reportValidity();
      firstInvalid.focus();
      if (statusEl) {
        statusEl.textContent = 'Confira os campos destacados antes de enviar.';
      }
      return false;
    }
    return true;
  }

  function buildMessage() {
    var nome = $('#form-nome').value.trim();
    var fone = $('#form-fone').value.trim();
    var email = $('#form-email').value.trim();
    var assunto = $('#form-assunto').value;
    var mensagem = $('#form-mensagem').value.trim();
    var interesse = interestInput ? interestInput.value.trim() : '';

    var lines = [
      'Olá, Atreva-se! Vim pelo site.',
      '',
      'Nome: ' + nome,
      'Assunto: ' + assunto
    ];
    if (interesse) lines.push('Interesse: ' + interesse);
    lines.push('', 'Mensagem:', mensagem);
    if (fone || email) {
      lines.push('', 'Contato:');
      if (fone) lines.push('WhatsApp/telefone: ' + fone);
      if (email) lines.push('E-mail: ' + email);
    }
    return { text: lines.join('\n'), nome: nome, fone: fone, email: email, assunto: assunto, mensagem: mensagem, interesse: interesse };
  }

  function setStatus(html) {
    if (statusEl) statusEl.innerHTML = html;
  }

  function sendWhatsApp() {
    if (!validateForm()) return;
    var data = buildMessage();
    var url = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(data.text);
    var opened = window.open(url, '_blank', 'noopener');
    if (opened) {
      setStatus('Abrimos o WhatsApp em outra aba com sua mensagem pronta. Se não abrir, <a href="' + url + '" target="_blank" rel="noopener">clique aqui para enviar</a>.');
    } else {
      setStatus('Seu navegador bloqueou a nova aba. <a href="' + url + '" target="_blank" rel="noopener">Clique aqui para abrir o WhatsApp com a mensagem</a>.');
    }
  }

  function sendEmail() {
    if (!validateForm()) return;
    var data = buildMessage();
    var subject = '[' + data.assunto + '] Contato pelo site — ' + data.nome;
    var body = data.text.replace(/^Olá, Atreva-se! Vim pelo site\.\s*/, 'Olá, Atreva-se!\n\n');
    var url = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    setStatus('Abrindo seu aplicativo de e-mail com a mensagem pronta… Se nada acontecer, <a href="' + url + '">clique aqui para abrir o e-mail</a> ou escreva direto para ' + EMAIL + '.');
    window.location.href = url;
  }

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      sendWhatsApp();
    });
    if (sendEmailBtn) {
      sendEmailBtn.addEventListener('click', function () {
        sendEmail();
      });
    }

    // Limpa o erro assim que a pessoa corrige o campo
    ['form-nome', 'form-email', 'form-fone', 'form-assunto', 'form-mensagem'].forEach(function (id) {
      var field = doc.getElementById(id);
      if (!field) return;
      field.addEventListener('input', function () {
        field.setCustomValidity('');
        var errorEl = doc.getElementById(id + '-erro');
        if (errorEl) errorEl.textContent = '';
        if (id === 'form-email' || id === 'form-fone') refreshValidity(field);
      });
      field.addEventListener('change', function () {
        if (id === 'form-email' || id === 'form-fone') refreshValidity(field);
      });
    });

    // Máscara suave para telefone brasileiro
    var foneInput = $('#form-fone');
    if (foneInput) {
      foneInput.addEventListener('input', function () {
        var digits = foneInput.value.replace(/\D/g, '').slice(0, 11);
        var formatted = digits;
        if (digits.length > 2) {
          formatted = '(' + digits.slice(0, 2) + ') ' + digits.slice(2);
        }
        if (digits.length > 6) {
          var isCell = digits.length === 11 || (digits.length > 10 && digits.charAt(2) === '9');
          var splitAt = isCell ? 7 : 6;
          formatted = '(' + digits.slice(0, 2) + ') ' + digits.slice(2, splitAt) + '-' + digits.slice(splitAt);
        }
        foneInput.value = formatted;
      });
    }
  }

  /* ---------- Animação de entrada ao rolar ---------- */
  var revealEls = $$('.reveal');
  if (revealEls.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('is-in'); });
    } else {
      var revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var target = entry.target;
          // pequeno escalonamento entre irmãos que entram juntos
          var siblings = target.parentElement ? Array.prototype.filter.call(target.parentElement.children, function (child) {
            return child.classList && child.classList.contains('reveal');
          }) : [];
          var index = siblings.indexOf(target);
          if (index > 0) target.style.setProperty('--delay', Math.min(index * 70, 280) + 'ms');
          target.classList.add('is-in');
          observer.unobserve(target);
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

      revealEls.forEach(function (el) {
        // o que já está na tela aparece sem esperar
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.94) {
          el.classList.add('is-in');
        } else {
          revealObserver.observe(el);
        }
      });
    }
  }

  /* ---------- Âncoras: foco para leitores de tela após navegar ---------- */
  doc.addEventListener('click', function (event) {
    var anchor = event.target.closest ? event.target.closest('a[href^="#"]') : null;
    if (!anchor) return;
    var id = anchor.getAttribute('href');
    if (!id || id === '#') return;
    var target = doc.getElementById(id.slice(1));
    if (!target) return;
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    window.setTimeout(function () {
      target.focus({ preventScroll: true });
    }, reduceMotion ? 40 : 520);
  });
})();
