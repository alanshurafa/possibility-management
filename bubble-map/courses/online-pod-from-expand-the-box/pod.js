/* Shared by every page: copy buttons, small storage helper, and the
   safety sheets (Ground, Someone isn't OK, and one for a person alone). Works from file://. */
(function () {
  'use strict';

  /* ---------- storage: this device only ---------- */
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };

  /* ---------- elements without innerHTML ---------- */
  function el(tag, props, kids) {
    var n = document.createElement(tag), p = props || {};
    Object.keys(p).forEach(function (k) {
      if (p[k] === null || p[k] === undefined || p[k] === false) return;
      if (k === 'text') n.textContent = p[k];
      else if (k === 'on') Object.keys(p.on).forEach(function (e) { n.addEventListener(e, p.on[e]); });
      else if (k === 'cls') n.className = p[k];
      else n.setAttribute(k, p[k] === true ? '' : p[k]);
    });
    [].concat(kids || []).forEach(function (c) {
      if (c === null || c === undefined || c === false) return;
      n.appendChild(typeof c === 'object' ? c : document.createTextNode(String(c)));
    });
    return n;
  }

  /* ---------- copying ---------- */
  function copy(text, button) {
    function done(ok) {
      if (!button) return;
      var was = button.getAttribute('data-label') || button.textContent;
      button.setAttribute('data-label', was);
      button.textContent = ok ? 'Copied' : 'Select it and copy by hand';
      clearTimeout(button._t);
      button._t = setTimeout(function () { button.textContent = was; }, 1800);
    }
    function old() {
      var t = el('textarea', { style: 'position:fixed;top:0;left:0;opacity:0', readonly: true });
      t.value = text;
      (document.querySelector('dialog[open]') || document.body).appendChild(t);
      t.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) {}
      t.remove();
      if (button) button.focus();
      done(ok);
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { done(true); }, old);
    else old();
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-copy]');
    if (!b) return;
    var src = document.getElementById(b.getAttribute('data-copy'));
    if (src) copy(('value' in src ? src.value : src.textContent).trim(), b);
  });

  /* ---------- safety sheets ---------- */
  var LINES = [
    ['United States', '988', 'call or text', 'tel:988'],
    ['United States', '741741', 'text HOME', 'sms:741741'],
    ['United States, if someone is hurting you', '1-800-799-7233', 'or text START to 88788', 'tel:18007997233'],
    ['Canada', '9-8-8', 'call or text', 'tel:988'],
    ['UK and Ireland', '116 123', 'Samaritans', 'tel:116123'],
    ['Australia', '13 11 14', 'Lifeline', 'tel:131114'],
    ['Germany', '0800 111 0 111', 'TelefonSeelsorge', 'tel:08001110111'],
    ['France', '3114', '', 'tel:3114'],
    ['Everywhere else', 'findahelpline.com', '', 'https://findahelpline.com']
  ];
  function lines() {
    return el('ul', { cls: 'lines' }, LINES.map(function (l) {
      var web = l[3].indexOf('https') === 0;
      var num = el('a', { href: l[3], target: web && '_blank', rel: web && 'noopener' }, el('b', { text: l[1] }));
      return el('li', {}, [l[0] + ': ', num, l[2] ? ', ' + l[2] : '']);
    }));
  }

  function sheet(name) {
    var s = SHEETS[name](), id = 'sheet-' + name, d = el('dialog', { id: id, cls: s.cls, 'aria-labelledby': id + '-h' });
    d.appendChild(el('h2', { id: id + '-h', text: s.title, tabindex: -1 }));
    s.body.forEach(function (n) { d.appendChild(n); });
    d.appendChild(el('div', { cls: 'row' }, el('button', { type: 'button', cls: 'primary', text: 'Close', on: { click: function () { d.close(); } } })));
    document.body.appendChild(d);
    return d;
  }

  var SHEETS = {
    ground: function () {
      return { cls: '', title: 'Ground', body: [
        el('p', { text: 'One person reads this slowly. Wait for everyone after each line.' }),
        el('ol', {}, ['Stop what you were doing.', 'Stand up. Both feet on the floor, knees soft.',
          'Breathe out longer than you breathe in. Three times.', 'Name three things you can see in the room.',
          'Name one thing you can hear.', 'One hand on your chest, the other on your belly. Your body is here.',
          'Decide, and say it out loud: go on, pause for ten minutes, or stop for today.'].map(function (t) { return el('li', { text: t }); })),
        el('p', { text: 'If someone can\'t say it, they aren\'t back yet. Do it again with them. After a second time without coming back, stop the exercise for tonight.' })
      ] };
    },
    notok: function () {
      return { cls: 'alarm', title: 'Someone isn\'t OK', body: [
        el('p', { text: 'The exercise stops now. One person talks to them. Everyone else stays on camera and keeps quiet.' }),
        el('ol', {}, [
          el('li', {}, ['Ask one question, in these words: ', el('strong', { text: '"Are you in immediate danger right now?"' })]),
          el('li', {}, [el('strong', { text: 'If yes: ' }), 'their buddy has the address they are sitting at. Ring the emergency number for that place, then their contact person. Stay on the call with them until somebody is there.']),
          el('li', {}, [el('strong', { text: 'If no: ' }), 'ground together. Then ask: stay, watch, or stop for tonight? If they stop, somebody they choose talks with them after the call, tonight.']),
          el('li', { text: 'If they were reliving something, lost track of where they were, or said they don\'t want to live, tell them plainly: "This is more than we can hold here. I\'m glad you said it. Who can you talk to today who is trained for this?" Then help them make that call.' }),
          el('li', { text: 'Nobody does this alone. Two people know about it before the evening ends.' })
        ]),
        el('h3', { text: 'Lines that answer' }), lines()
      ] };
    },
    alone: function () {
      return { cls: 'alarm', title: 'You\'re not OK right now', body: [
        el('p', { text: 'The practice is over for today. Leave the chat.' }),
        el('ol', {}, [
          el('li', {}, [el('strong', { text: 'If you might hurt yourself, or you\'re in danger, ' }), 'ring your emergency number now: 911 in the US and Canada, 112 in most of Europe, 999 in the UK, 000 in Australia.']),
          el('li', { text: 'If not: both feet on the floor. Breathe out longer than you breathe in, three times. Name three things you can see in the room.' }),
          el('li', { text: 'Ring a person. You can say: "I\'m not doing well. You don\'t have to fix anything. Can you stay on the phone with me for a bit?"' }),
          el('li', { text: 'Nobody picks up? One of these will. You don\'t have to be in an emergency to call.' })
        ]), lines()
      ] };
    }
  };

  var made = {};
  function open(name) {
    if (!made[name]) made[name] = sheet(name);
    if (!made[name].open) {
      made[name].showModal();
      made[name].querySelector('h2').focus();      /* else the browser jumps to the first link, far down the sheet */
      made[name].scrollTop = 0;
    }
    document.dispatchEvent(new CustomEvent('pod:sheet', { detail: name }));
    return made[name];
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-sheet]');
    if (b) { e.preventDefault(); open(b.getAttribute('data-sheet')); }
  });

  /* any list of crisis lines written into a page, and the sheets again for paper */
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-lines]').forEach(function (n) { n.appendChild(lines()); });
    document.querySelectorAll('[data-paper]').forEach(function (n) {
      var s = SHEETS[n.getAttribute('data-paper')]();
      n.appendChild(el('h3', { text: s.title }));
      s.body.forEach(function (x) { if (x.tagName !== 'H3' && x.className !== 'lines') n.appendChild(x); });
    });
  });

  /* ---------- small formatting ---------- */
  function clock(ms, zone) {
    var o = { hour: 'numeric', minute: '2-digit' };
    if (zone) o.timeZoneName = 'short';
    var t = new Date(ms).toLocaleTimeString([], o);
    return zone ? t : t.replace(/\s/g, '\u00a0');   /* on the page, 8:24 PM never breaks across lines */
  }
  function mins(m) {
    var whole = Math.floor(m), half = m - whole >= 0.5;
    if (!whole && half) return 'half a minute';
    return whole + (half ? '\u00bd' : '') + (whole === 1 && !half ? ' minute' : ' minutes');
  }
  function short(m) {
    var whole = Math.floor(m), f = m - whole;
    var frac = f >= 0.74 ? '\u00be' : f >= 0.49 ? '\u00bd' : f >= 0.24 ? '\u00bc' : '';
    return (whole || !frac ? whole : '') + frac + ' min';
  }

  /* the evening, drawn to scale */
  function strip(call, n, label) {
    var P = window.POD, s = el('div', { cls: 'strip', role: 'img', 'aria-label': label || 'The shape of the evening: ' +
      Math.round(P.total(call, n)) + ' minutes, ' + call.segs.filter(function (x) { return x.k === 'rooms'; }).length + ' rounds in small rooms' });
    call.segs.forEach(function (x) { s.appendChild(el('i', { cls: x.k, style: 'flex:' + P.minutes(x, n) + ' 1 0', title: x.t + ', ' + short(P.minutes(x, n)) })); });
    return s;
  }

  /* ---------- one step of an evening, as page content ---------- */
  function moduleUrl(m) { return window.POD.COURSE + 'Course/module-' + (m < 10 ? '0' : '') + m + '.html'; }
  var PUBLIC = 'https://possibilitymanagement.xyz/bubble-map/courses/online-pod-from-expand-the-box/';
  function absolute(u) {
    var base = /^https?:$/.test(location.protocol) && !/^(localhost|127\.)/.test(location.hostname) ? location.href : PUBLIC;
    return new URL(u, base).href;
  }

  /* who gets how long, in each size of room you have tonight */
  function rooms(seg, n) {
    var P = window.POD, r = P.split(n, seg.size), seen = {}, out = [];
    out.push(n <= 3 ? 'There are ' + (n === 2 ? 'two' : 'three') + ' of you, so nobody changes rooms.'
      : 'Rooms tonight: ' + P.words(r) + '.');
    r.forEach(function (s) {
      if (seen[s]) return;
      seen[s] = 1;
      var t = P.turn(seg, n, s), line = (s === 2 ? 'In a pair: ' : 'In a three: ') + mins(t) + ' each.';
      if (s > seg.size) line += ' ' + seg.bigNote;
      if (s < seg.size) line += (seg.smallNote ? ' ' + seg.smallNote : '') + (t > seg.each ? ' You have longer, so go slower.' : '');
      out.push(line);
    });
    return out;
  }

  /* the text people need in front of them once they leave the main room */
  function chat(seg, n, until) {
    var P = window.POD, a = [seg.t.toUpperCase()];
    a.push(rooms(seg, n).slice(1).join('\n'));
    if (until) a.push('Back in the main room at ' + clock(until, true) + '.');
    a.push('');
    seg.steps.forEach(function (x) { a.push(short(x[0]) + ': ' + x[1]); });
    if (seg.stop) a.push('', P.STOP_ROOMS, P.STOP.join('\n'));
    return a.join('\n');
  }

  function segBody(seg, n) {
    var P = window.POD, out = [];
    if (seg.k === 'rooms') out.push(el('div', { cls: 'rooms-tonight' }, rooms(seg, n).map(function (t, i) { return el('p', { cls: i ? '' : 'first', text: t }); })));
    if (seg.say) out.push(el('div', { cls: 'quote say' }, seg.say.map(function (t) { return el('p', { text: t }); })));
    if (seg.steps) {
      if (seg.stepsTitle) out.push(el('p', { cls: 'steps-title', text: seg.stepsTitle }));
      out.push(el('ol', { cls: 'steps' + (seg.steps[0][0] ? '' : ' plain') }, seg.steps.map(function (x) {
        return el('li', {}, [x[0] ? el('b', { text: short(x[0]) }) : null, el('span', { text: x[1] })]);
      })));
    }
    if (seg.map) {
      out.push(el('div', { cls: 'card' }, [
        el('a', { href: seg.mapUrl, target: '_blank', rel: 'noopener', cls: 'thumb' }, [
          el('img', { src: P.COURSE + 'Maps/' + seg.map + '.webp', alt: 'Map ' + seg.map + ' from Expand the Box', loading: 'lazy' }),
          el('span', { text: 'Open the map' })]),
        seg.read ? el('div', { cls: 'read' }, [el('p', { cls: 'steps-title', text: 'The card, to read aloud' })].concat(seg.read.map(function (t) { return el('p', { text: t }); }))) : null
      ]));
    }
    if (seg.stop) out.push(el('div', { cls: 'stopwords' }, (seg.k === 'rooms' ? [P.STOP_ROOMS] : []).concat(P.STOP).map(function (t) { return el('p', { text: t }); })));
    if (seg.link) out.push(el('p', {}, el('a', { href: seg.link[0], target: '_blank', rel: 'noopener', text: seg.link[1] })));
    if (seg.note) out.push(el('p', { cls: 'note', text: seg.note }));
    return out;
  }

  window.PodUI = { store: store, el: el, copy: copy, open: open, clock: clock, mins: mins, short: short, strip: strip,
    segBody: segBody, chat: chat, moduleUrl: moduleUrl, absolute: absolute, LINES: LINES };
})();
