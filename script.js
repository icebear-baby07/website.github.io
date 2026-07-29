(function(){

  function catSVG(opts){
    opts = opts || {};
    var fill = opts.fill || '#F5E9DC';
    var mood = opts.mood || 'normal';

    var eyeL, eyeR, prop = '';

    if (mood === 'sleepy'){
      eyeL = '<path class="cat-eye-fixed" d="M86,106 Q100,116 114,106" fill="none" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>';
      eyeR = '<path class="cat-eye-fixed" d="M126,106 Q140,116 154,106" fill="none" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>';
      prop = '<text x="168" y="52" font-family="Baloo 2, sans-serif" font-size="24" fill="var(--ink)">z z Z</text>';
    } else if (mood === 'hearts'){
      eyeL = '<path class="cat-eye-fixed" d="M100,98 C95,90 84,92 86,101 C87,107 100,116 100,116 C100,116 113,107 114,101 C116,92 105,90 100,98 Z" fill="var(--blush-deep)"/>';
      eyeR = '<path class="cat-eye-fixed" d="M140,98 C135,90 124,92 126,101 C127,107 140,116 140,116 C140,116 153,107 154,101 C156,92 145,90 140,98 Z" fill="var(--blush-deep)"/>';
    } else if (mood === 'wink'){
      eyeL = '<g class="cat-eye"><circle cx="100" cy="108" r="9" fill="var(--ink)"/><circle cx="103" cy="105" r="3" fill="#fff"/></g>';
      eyeR = '<path class="cat-eye-fixed" d="M126,106 Q140,116 154,106" fill="none" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>';
    } else if (mood === 'playful'){
      eyeL = '<g class="cat-eye"><circle cx="100" cy="108" r="9" fill="var(--ink)"/><circle cx="103" cy="105" r="3" fill="#fff"/></g>';
      eyeR = '<g class="cat-eye"><circle cx="140" cy="108" r="9" fill="var(--ink)"/><circle cx="143" cy="105" r="3" fill="#fff"/></g>';
      prop = '<g><circle cx="196" cy="238" r="19" fill="var(--sky)" stroke="var(--ink)" stroke-width="4"/><path d="M182,227 Q196,238 182,249 M196,219 Q207,238 196,257 M212,227 Q196,238 212,249" stroke="var(--ink)" stroke-width="2" fill="none"/></g>';
    } else {
      eyeL = '<g class="cat-eye"><circle cx="100" cy="108" r="9" fill="var(--ink)"/><circle cx="103" cy="105" r="3" fill="#fff"/></g>';
      eyeR = '<g class="cat-eye"><circle cx="140" cy="108" r="9" fill="var(--ink)"/><circle cx="143" cy="105" r="3" fill="#fff"/></g>';
    }

    return '' +
    '<svg viewBox="0 0 240 280" class="cat-svg" aria-hidden="true" style="--cat-fill:' + fill + '">' +
      '<path class="cat-tail" d="M205,220 Q244,208 236,164 Q231,136 202,142" fill="none" stroke="var(--ink)" stroke-width="15" stroke-linecap="round"/>' +
      '<ellipse cx="120" cy="207" rx="88" ry="60" fill="var(--cat-fill)" stroke="var(--ink)" stroke-width="5"/>' +
      '<ellipse cx="90" cy="256" rx="17" ry="12" fill="var(--cat-fill)" stroke="var(--ink)" stroke-width="4"/>' +
      '<ellipse cx="150" cy="256" rx="17" ry="12" fill="var(--cat-fill)" stroke="var(--ink)" stroke-width="4"/>' +
      '<polygon class="cat-ear-l" points="68,70 92,16 112,66" fill="var(--cat-fill)" stroke="var(--ink)" stroke-width="5"/>' +
      '<polygon class="cat-ear-r" points="172,70 148,16 128,66" fill="var(--cat-fill)" stroke="var(--ink)" stroke-width="5"/>' +
      '<polygon points="76,62 92,32 103,60" fill="var(--blush)"/>' +
      '<polygon points="164,62 148,32 137,60" fill="var(--blush)"/>' +
      '<ellipse cx="120" cy="108" rx="76" ry="68" fill="var(--cat-fill)" stroke="var(--ink)" stroke-width="5"/>' +
      '<ellipse cx="78" cy="130" rx="15" ry="9" fill="var(--blush)" opacity="0.6"/>' +
      '<ellipse cx="162" cy="130" rx="15" ry="9" fill="var(--blush)" opacity="0.6"/>' +
      eyeL + eyeR +
      '<polygon points="112,124 128,124 120,133" fill="var(--blush-deep)" stroke="var(--ink)" stroke-width="2"/>' +
      '<path d="M100,135 Q110,147 120,136 Q130,147 140,135" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>' +
      '<line x1="38" y1="118" x2="80" y2="113" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="36" y1="129" x2="80" y2="127" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="38" y1="140" x2="80" y2="135" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="202" y1="118" x2="160" y2="113" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="204" y1="129" x2="160" y2="127" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="202" y1="140" x2="160" y2="135" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>' +
      prop +
    '</svg>';
  }

  /* ---------- hero cat / pat interaction ---------- */
  var heroCatWrap = document.getElementById('heroCatWrap');
  heroCatWrap.innerHTML = catSVG({ fill:'#F5E9DC', mood:'normal' });

  var messages = [
    "every pat = one more reason you're loved.",
    "purrrr... you have great taste in cats.",
    "mrrrp! (that means 'you're wonderful' in cat)",
    "this cat approves of you. high honor.",
    "fun fact: you're kind of the best.",
    "the cat says thank you for existing.",
    "warning: excessive cuteness ahead. that's you.",
    "one more pat, one more reason to smile."
  ];
  var lastMsgIndex = -1;
  var patCount = 0;
  var speechBubble = document.getElementById('speechBubble');
  var patCounter = document.getElementById('patCounter');

  function randomMessage(){
    var i;
    do { i = Math.floor(Math.random() * messages.length); } while (i === lastMsgIndex && messages.length > 1);
    lastMsgIndex = i;
    return messages[i];
  }

  function spawnHearts(originEl){
    var stage = originEl.closest('.cat-stage');
    var rect = originEl.getBoundingClientRect();
    var stageRect = stage.getBoundingClientRect();
    for (var i = 0; i < 5; i++){
      var el = document.createElement('span');
      el.className = 'floaty';
      el.textContent = Math.random() < 0.5 ? '💜' : '🐾';
      el.style.left = (rect.left - stageRect.left + rect.width / 2 + (Math.random() * 60 - 30)) + 'px';
      el.style.top = (rect.top - stageRect.top + rect.height / 2) + 'px';
      el.style.setProperty('--drift', (Math.random() * 80 - 40) + 'px');
      stage.appendChild(el);
      el.addEventListener('animationend', function(){ this.remove(); });
    }
  }

  function patCat(){
    patCount++;
    patCounter.textContent = patCount + (patCount === 1 ? ' pat' : ' pats') + ' and counting';
    speechBubble.textContent = randomMessage();
    heroCatWrap.classList.remove('bounce');
    void heroCatWrap.offsetWidth;
    heroCatWrap.classList.add('bounce');
    spawnHearts(heroCatWrap);
  }
  heroCatWrap.addEventListener('click', patCat);

  /* ---------- reason cards ---------- */
  var reasons = [
    "ure so sarap, eme bwahahha you make hard days feel a little lighter, just by being you.",
    "You listen in a way that makes people feel like they matter, thankyou bebe.",
    "Your laugh is genuinely one of my favorite sounds. and ure moan ofc hehe.",
    "You show up for people, even on your busiest days. im very proud of u.",
    "You make ordinary moments feel like something worth remembering. u always find a way to make something special especially if u wanna cheer me up.",
    "Honestly? The world is better with you in it."
  ];
  var grid = document.getElementById('reasonGrid');
  reasons.forEach(function(text, idx){
    var card = document.createElement('div');
    card.className = 'reason-card';
    var front = document.createElement('button');
    front.type = 'button';
    front.className = 'reason-front';
    front.setAttribute('aria-label', 'Reveal reason ' + (idx + 1));
    front.innerHTML = '<span class="paw-icon">🐾</span><span>Reason #' + (idx + 1) + '</span>';

    var back = document.createElement('div');
    back.className = 'reason-back';
    var p = document.createElement('p');
    p.contentEditable = 'true';
    p.spellcheck = false;
    p.textContent = text;
    var flipBack = document.createElement('button');
    flipBack.type = 'button';
    flipBack.className = 'flip-back';
    flipBack.setAttribute('aria-label', 'Flip back');
    flipBack.textContent = '↺';
    back.appendChild(p);
    back.appendChild(flipBack);

    var inner = document.createElement('div');
    inner.className = 'reason-inner';
    inner.appendChild(front);
    inner.appendChild(back);
    card.appendChild(inner);

    front.addEventListener('click', function(){ card.classList.add('flipped'); });
    flipBack.addEventListener('click', function(){ card.classList.remove('flipped'); });

    grid.appendChild(card);
  });

  /* ---------- envelope / letter ---------- */
  var envelopeBtn = document.getElementById('envelopeBtn');
  var envelopeLabel = document.getElementById('envelopeLabel');
  var letterPanel = document.getElementById('letterPanel');
  envelopeBtn.addEventListener('click', function(){
    var isOpen = envelopeBtn.classList.toggle('open');
    envelopeBtn.setAttribute('aria-expanded', String(isOpen));
    letterPanel.classList.toggle('open', isOpen);
    envelopeLabel.textContent = isOpen ? 'tap to close' : 'tap to open';
  });

  /* ---------- gallery ---------- */
  var cats = [
    { fill:'#FFF3D6', mood:'sleepy', caption:'This one took an extra long nap, just to dream about you.' },
    { fill:'#BFE3FA', mood:'playful', caption:'This one saved you the best piece of yarn.' },
    { fill:'#C9AEEA', mood:'hearts', caption:'This one thinks you are, scientifically, purrfect.' },
    { fill:'#F5E9DC', mood:'wink', caption:'This one says hi, and also — you look nice today.' }
  ];
  var catIndex = 0;
  var galleryCard = document.getElementById('galleryCard');
  var dotsWrap = document.getElementById('galleryDots');

  cats.forEach(function(_, i){
    var d = document.createElement('span');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    dotsWrap.appendChild(d);
  });

  function renderCat(i){
    var c = cats[i];
    galleryCard.innerHTML =
      '<div class="gallery-cat">' + catSVG({ fill:c.fill, mood:c.mood }) + '</div>' +
      '<p class="gallery-caption">' + c.caption + '</p>';
    Array.prototype.forEach.call(dotsWrap.children, function(d, di){
      d.classList.toggle('active', di === i);
    });
    Array.prototype.forEach.call(galleryCard.querySelectorAll('.cat-eye'), function(eye){
      eye.style.animationDelay = (Math.random() * 4) + 's';
    });
  }
  renderCat(0);

  document.getElementById('prevCat').addEventListener('click', function(){
    catIndex = (catIndex - 1 + cats.length) % cats.length;
    renderCat(catIndex);
  });
  document.getElementById('nextCat').addEventListener('click', function(){
    catIndex = (catIndex + 1) % cats.length;
    renderCat(catIndex);
  });

  /* ---------- finale confetti ---------- */
  var sendBtn = document.getElementById('sendLoveBtn');
  var confettiLayer = document.getElementById('confettiLayer');
  var toast = document.getElementById('finaleToast');
  var toastTimer = null;

  sendBtn.addEventListener('click', function(){
    var pieces = ['💜','💙','🐾','✨'];
    for (var i = 0; i < 28; i++){
      var el = document.createElement('span');
      el.className = 'confetti-piece';
      el.textContent = pieces[Math.floor(Math.random() * pieces.length)];
      el.style.left = Math.random() * 100 + '%';
      el.style.animationDelay = (Math.random() * 0.4) + 's';
      el.style.setProperty('--fall-duration', (2 + Math.random() * 1.5) + 's');
      confettiLayer.appendChild(el);
      el.addEventListener('animationend', function(){ this.remove(); });
    }
    toast.textContent = 'sent, with love. 💌';
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toast.textContent = ''; }, 4000);
  });

  /* ---------- idle blink randomization for hero cat ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.cat-eye'), function(eye){
    eye.style.animationDelay = (Math.random() * 4) + 's';
  });

})();
