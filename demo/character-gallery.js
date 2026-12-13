/* Orchard Vale Character Registry interactivity (demo/character-gallery.html)
   Role filters, smooth-scroll hero stage jumps, and fit-to-screen dialog lightbox. */

(function () {
  'use strict';

  var ROLE_LABELS = {
    all: 'guild characters',
    leadership: 'Leadership & Strategy characters',
    engineering: 'Build & Engineering characters',
    research: 'Research & Records characters',
    operations: 'Operations & Delivery characters'
  };

  function initCharacterRegistry() {
    var filterButtons = Array.prototype.slice.call(document.querySelectorAll('.role-chip[data-role-filter]'));
    var cards = Array.prototype.slice.call(document.querySelectorAll('.character-card[data-role]'));
    var statusEl = document.getElementById('role-status');
    var stage = document.querySelector('.registry-stage');
    var picker = stage.querySelector('.cast-picker');
    var jump = document.getElementById('cast-jump');
    var stageMotion = document.getElementById('cast-motion');
    var selected = cards[0].querySelector('.character-stage-btn');
    var playing = null;
    var lines = {
      fox: ['../src/assets/orchard-vale/scenes/ultrawide-21x9/scene-workshop-forge-wide-21x9.webp', 'Start with a level foundation. By teatime we’ll be hanging the door.'],
      badger: ['../src/assets/orchard-vale/scenes/ultrawide-21x9/scene-watchtower-monitoring-wide-21x9.webp', 'Rabbit draws up the plan, Fox builds it, and Owl checks the work. I’ll keep us on track.'],
      owl: ['../src/assets/orchard-vale/scenes/ultrawide-21x9/scene-library-studyhall-wide-21x9.webp', 'Page forty, third line down. There’s the original entry that settles it.'],
      rabbit: ['../src/assets/orchard-vale/scenes/ultrawide-21x9/scene-guildhall-planner-wide-21x9.webp', 'A brass pin for each milestone. See that little gap? That’s our rainy day.'],
      mouse: ['../src/assets/orchard-vale/scenes/ultrawide-21x9/scene-hearthside-mailroom-wide-21x9.webp', 'One last entry for the record. Give the ink a moment before you fold it.'],
      mole: ['../src/assets/orchard-vale/scenes/ultrawide-21x9/scene-watermill-automation-wide-21x9.webp', 'Turn the wheel slowly. I’ll check each connection as we go.'],
      robin: ['../src/assets/orchard-vale/scenes/ultrawide-21x9/scene-stables-deployment-wide-21x9.webp', 'Straight to the right doorstep. Watch the sign for the delivery mark.'],
      otter: ['../src/assets/orchard-vale/scenes/ultrawide-21x9/scene-orchard-vale-village-wide-21x9.webp', 'You stuck with it all the way to the last tick. This gold star is yours!'],
      squirrel: ['../src/assets/orchard-vale/scenes/ultrawide-21x9/scene-prosperity-grove-finance-wide-21x9.webp', 'One shelf for winter, one for today. A good ledger tells you which is which.'],
      deer: ['../src/assets/orchard-vale/scenes/ultrawide-21x9/scene-countryside-route-map-wide-21x9.webp', 'Let’s check the village charter. Ah, we can move the gate if the footpath stays open.']
    };

    var totalCount = cards.length;
    var roleCounts = { all: totalCount };
    cards.forEach(function (card) {
      var role = card.getAttribute('data-role') || '';
      if (role) roleCounts[role] = (roleCounts[role] || 0) + 1;
    });

    Object.keys(roleCounts).forEach(function (key) {
      var badge = document.querySelector('[data-role-count="' + key + '"]');
      if (badge) badge.textContent = String(roleCounts[key]);
    });

    function applyRoleFilter(roleKey, announceChange) {
      var active = roleCounts[roleKey] ? roleKey : 'all';
      var visible = 0;

      cards.forEach(function (card) {
        var show = active === 'all' || card.getAttribute('data-role') === active;
        if (!show && playing && card.contains(playing)) setPlaying(null);
        card.hidden = !show;
        if (show) visible += 1;
      });

      filterButtons.forEach(function (btn) {
        var selected = btn.getAttribute('data-role-filter') === active;
        btn.setAttribute('aria-pressed', selected ? 'true' : 'false');
      });

      var label = ROLE_LABELS[active] || 'guild characters';
      var message = active === 'all'
        ? 'Showing ' + visible + ' of ' + totalCount + ' guild characters'
        : 'Showing ' + visible + ' ' + label;

      if (statusEl) statusEl.textContent = message;
      if (announceChange && window.OrchardVale && typeof window.OrchardVale.announce === 'function') {
        window.OrchardVale.announce(message, 'polite');
      }
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyRoleFilter(btn.getAttribute('data-role-filter') || 'all', true);
      });
    });

    // A single, opt-in GIF can be shown in the card, the scene and the lightbox.
    // Read the original WebP from the trigger so a swap never loses its path.
    function labelMotion(button, trigger) {
      button.textContent = playing === trigger ? 'Show still' : 'Play GIF';
      button.classList.toggle('is-playing', playing === trigger);
      button.setAttribute('aria-label', button.textContent + ' for ' + trigger.closest('article').dataset.name);
    }

    function renderStage() {
      var figure = stage.querySelector('.ov-scene__figure');
      var src = itemFromButton(selected).src;
      if (figure.getAttribute('src') !== src) figure.src = src;
      labelMotion(stageMotion, selected);
    }

    function renderCard(trigger) {
      var card = trigger.closest('article');
      var item = itemFromButton(trigger);
      var image = trigger.querySelector('img');
      image.src = item.src;
      image.alt = item.alt;
      trigger.setAttribute('aria-label', 'Inspect ' + item.title + ' in lightbox');
      labelMotion(card.querySelector('.card-motion'), trigger);
    }

    function setPlaying(trigger) {
      var previous = playing;
      playing = trigger;
      if (previous) renderCard(previous);
      if (playing) renderCard(playing);
      renderStage();
      if (lightbox && lightbox.open) renderCurrent();
      if (playing) window.OrchardVale.announce(playing.dataset.gifAlt, 'polite');
    }

    function toggleMotion(trigger) {
      setPlaying(playing === trigger ? null : trigger);
    }

    function playInView(trigger, preview) {
      toggleMotion(trigger);
      // On short screens the controls can be visible while the artwork is above the viewport.
      if (playing && preview.getBoundingClientRect().top < 0) {
        preview.scrollIntoView({ block: 'nearest' });
      }
    }

    stageMotion.addEventListener('click', function () {
      playInView(selected, stage.querySelector('.ov-scene__view'));
    });
    stageMotion.hidden = false;
    renderStage();

    // Recover from a missing download even when its card is off screen and lazy.
    document.addEventListener('error', function (event) {
      if (playing && event.target instanceof HTMLImageElement &&
          event.target.getAttribute('src') === playing.dataset.gifSrc) {
        setPlaying(null);
        window.OrchardVale.toast('Could not load the GIF. Showing the still illustration.', 'warning');
      }
    }, true);

    cards.forEach(function (card, index) {
      var trigger = card.querySelector('.character-stage-btn');
      var motion = document.createElement('button');
      motion.type = 'button';
      motion.className = 'ov-button ov-button--brass ov-button--sm card-motion';
      labelMotion(motion, trigger);
      motion.addEventListener('click', function () { playInView(trigger, trigger); });
      var copy = document.createElement('button');
      copy.type = 'button';
      copy.className = 'ov-button ov-button--sm';
      copy.textContent = 'Copy GIF Path';
      copy.dataset.ovCopy = gifPath(trigger);
      copy.dataset.ovCopyToast = 'Copied ' + card.dataset.name + ' GIF path.';
      card.querySelector('.card-actions').prepend(motion, copy);

      var label = document.createElement('label');
      label.title = card.dataset.name;
      var radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'cast';
      radio.setAttribute('aria-label', card.dataset.name);
      radio.checked = index === 0;
      var portrait = card.querySelector('.avatar').cloneNode();
      portrait.className = 'ov-avatar';
      portrait.alt = '';
      portrait.loading = 'eager';
      label.append(radio, portrait);
      picker.appendChild(label);
      radio.addEventListener('change', function () {
        var entry = lines[card.id.slice(5)];
        selected = trigger;
        var figure = stage.querySelector('.ov-scene__figure');
        figure.replaceWith(figure.cloneNode());
        if (playing && playing !== selected) setPlaying(null);
        else renderStage();
        stage.querySelector('.ov-scene__landscape').src = entry[0];
        document.getElementById('cast-name').textContent = card.dataset.name;
        document.getElementById('cast-line').textContent = '“' + entry[1] + '”';
        jump.hash = card.id;
      });
    });
    picker.hidden = false;

    var highlightTimer;
    jump.addEventListener('click', function (event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      var card = document.getElementById(jump.hash.slice(1));
      if (!card) return;
      event.preventDefault();
      if (card.hidden) applyRoleFilter('all', true);
      card.querySelector('.character-stage-btn').focus({ preventScroll: true });
      card.scrollIntoView({ block: 'center' });
      cards.forEach(function (c) { c.classList.remove('is-highlighted'); });
      card.classList.add('is-highlighted');
      window.clearTimeout(highlightTimer);
      highlightTimer = window.setTimeout(function () { card.classList.remove('is-highlighted'); }, 2200);
    });

    // Accessible Fit-to-Screen Dialog Lightbox with Prev / Next navigation.
    var lightbox = document.getElementById('character-lightbox');
    var lbTitle = document.getElementById('char-lb-title');
    var lbCounter = document.getElementById('char-lb-counter');
    var lbStage = document.getElementById('char-lb-stage');
    var lbImage = document.getElementById('char-lb-image');
    var lbChips = document.getElementById('char-lb-chips');
    var lbPath = document.getElementById('char-lb-path');
    var lbPrev = document.getElementById('char-lb-prev');
    var lbNext = document.getElementById('char-lb-next');
    var lbZoom = document.getElementById('char-lb-zoom');
    var lbMotion = document.getElementById('char-lb-motion');
    var lbCopyPath = document.getElementById('char-lb-copy-path');
    var lbCopySnippet = document.getElementById('char-lb-copy-snippet');

    var activeItems = [];
    var activeIndex = 0;

    function gifPath(btn) {
      return btn.dataset.gifSrc.replace(/^\.\.\//, '');
    }

    function itemFromButton(btn) {
      if (btn === playing) {
        return {
          title: btn.closest('article').dataset.name + ' — Animated GIF',
          alt: btn.dataset.gifAlt,
          role: btn.dataset.lbRole,
          variant: 'Transparent 512×512 GIF',
          path: gifPath(btn),
          src: btn.dataset.gifSrc
        };
      }
      return {
        title: btn.getAttribute('data-lb-title') || 'Character Artwork',
        alt: btn.dataset.lbTitle,
        role: btn.getAttribute('data-lb-role') || '',
        variant: btn.getAttribute('data-lb-variant') || '',
        path: btn.getAttribute('data-lb-path') || '',
        src: btn.getAttribute('data-lb-src') || ''
      };
    }

    function setZoom(actualSize) {
      if (!lbStage || !lbZoom) return;
      lbStage.classList.toggle('is-actual-size', actualSize);
      lbZoom.setAttribute('aria-pressed', actualSize ? 'true' : 'false');
      lbZoom.textContent = actualSize ? 'Fit to Screen' : '100% Actual Size';
    }

    function setSurface(surface) {
      if (lightbox) lightbox.setAttribute('data-surface', surface);
      var btns = document.querySelectorAll('[data-lb-surface]');
      Array.prototype.forEach.call(btns, function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-lb-surface') === surface ? 'true' : 'false');
      });
    }

    function renderCurrent() {
      var trigger = activeItems[activeIndex];
      if (!trigger) return;
      var item = itemFromButton(trigger);
      lbMotion.hidden = !trigger.dataset.gifSrc;
      if (!lbMotion.hidden) labelMotion(lbMotion, trigger);

      if (lbTitle) lbTitle.textContent = item.title;
      if (lbCounter) lbCounter.textContent = (activeIndex + 1) + ' / ' + activeItems.length;
      if (lbImage) {
        lbImage.src = item.src;
        lbImage.alt = item.alt;
      }
      if (lbPath) lbPath.textContent = item.path;

      if (lbChips) {
        lbChips.textContent = '';
        [
          { label: item.role, cls: 'ov-chip ov-chip--green' },
          { label: item.variant, cls: 'ov-chip ov-chip--amber' }
        ].forEach(function (info) {
          if (!info.label) return;
          var span = document.createElement('span');
          span.className = info.cls;
          span.textContent = info.label;
          lbChips.appendChild(span);
        });
      }

      if (lbPrev) lbPrev.disabled = activeItems.length <= 1;
      if (lbNext) lbNext.disabled = activeItems.length <= 1;
      if (lbStage) lbStage.scrollTo({ top: 0, left: 0 });
    }

    function openLightboxFor(triggerBtn) {
      var group = triggerBtn.getAttribute('data-lb-group');
      var allTriggers = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox-trigger]'));
      var scoped = allTriggers.filter(function (btn) {
        if (group === 'sheets') return btn.getAttribute('data-lb-group') === 'sheets';
        if (btn.getAttribute('data-lb-group') === 'sheets') return false;
        var parentCard = btn.closest('.character-card');
        return !parentCard || !parentCard.hidden;
      });

      activeItems = scoped;
      activeIndex = Math.max(0, scoped.indexOf(triggerBtn));
      setZoom(false);
      renderCurrent();

      if (window.OrchardVale && typeof window.OrchardVale.openDialog === 'function') {
        window.OrchardVale.openDialog(lightbox, triggerBtn);
      } else if (lightbox && typeof lightbox.showModal === 'function') {
        lightbox.showModal();
      }
    }

    function stepLightbox(delta) {
      if (activeItems.length <= 1) return;
      activeIndex = (activeIndex + delta + activeItems.length) % activeItems.length;
      renderCurrent();
    }

    var triggers = document.querySelectorAll('[data-lightbox-trigger]');
    Array.prototype.forEach.call(triggers, function (btn) {
      btn.addEventListener('click', function () {
        openLightboxFor(btn);
      });
    });

    if (lbPrev) lbPrev.addEventListener('click', function () { stepLightbox(-1); });
    if (lbNext) lbNext.addEventListener('click', function () { stepLightbox(1); });
    lbMotion.addEventListener('click', function () { toggleMotion(activeItems[activeIndex]); });

    if (lbZoom) {
      lbZoom.addEventListener('click', function () {
        setZoom(lbZoom.getAttribute('aria-pressed') !== 'true');
      });
    }

    Array.prototype.forEach.call(document.querySelectorAll('[data-lb-surface]'), function (btn) {
      btn.addEventListener('click', function () {
        setSurface(btn.getAttribute('data-lb-surface') || 'parchment');
      });
    });

    if (lbCopyPath) {
      lbCopyPath.addEventListener('click', function () {
        var item = itemFromButton(activeItems[activeIndex]);
        if (!item || !window.OrchardVale) return;
        window.OrchardVale.copyText(item.path).then(function () {
          window.OrchardVale.toast('Copied path: ' + item.path, 'success');
        }, function () {
          window.OrchardVale.toast('Could not copy automatically.', 'warning');
        });
      });
    }

    if (lbCopySnippet) {
      lbCopySnippet.addEventListener('click', function () {
        var item = itemFromButton(activeItems[activeIndex]);
        if (!item || !window.OrchardVale) return;
        var snippet = '<img src="../' + item.path + '" alt="' + item.alt.replace(/"/g, '&quot;') + '" decoding="async">';
        window.OrchardVale.copyText(snippet).then(function () {
          window.OrchardVale.toast('Copied <img> snippet for ' + item.title + '.', 'success');
        }, function () {
          window.OrchardVale.toast('Could not copy automatically.', 'warning');
        });
      });
    }

    if (lightbox) {
      lightbox.addEventListener('keydown', function (event) {
        if (!lightbox.open || (event.target === lbStage && lbStage.classList.contains('is-actual-size'))) return;
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          stepLightbox(-1);
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          stepLightbox(1);
        }
      });
    }

    applyRoleFilter('all', false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCharacterRegistry);
  } else {
    initCharacterRegistry();
  }
})();
