/* ================================================
   PSGMX Forks – Grand Reveal Script
   Hidden Identity → Countdown → Name Reveal
   ================================================ */

; (function () {
  'use strict';

  /* ------------------------------------------------
     DOM References
     ------------------------------------------------ */
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];

  const preloader = $('#preloader');
  const preloaderLine = $('#preloaderLine');
  const particleCanvas = $('#particleCanvas');
  const mainContent = $('#mainContent');
  const abstractSymbol = $('#abstractSymbol');
  const taglineBlock = $('#taglineBlock');
  const taglineLines = $$('.tagline-line');
  const launchSection = $('#launchSection');
  const launchBtn = $('#launchBtn');
  const countdownOverlay = $('#countdownOverlay');
  const countdownGlow = $('#countdownGlow');
  const countdownNumber = $('#countdownNumber');
  const revealOverlay = $('#revealOverlay');
  const energyBurst = $('#energyBurst');
  const revealContent = $('#revealContent');
  const confettiCanvas = $('#confettiCanvas');
  const audioToggle = $('#audioToggle');

  /* ------------------------------------------------
     Particle System (Canvas)
     ------------------------------------------------ */
  const ctx = particleCanvas.getContext('2d');
  let particles = [];
  let codeSnippets = [];
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let particleSpeedMultiplier = 1; // increases during countdown

  const CODE_FRAGMENTS = [
    'git fork', 'npm init', 'const app', '() => {}', 'pip install',
    'git push', 'open source', '<div />', 'fn main()', '#include',
    'import os', 'def run():', 'class App', '0x0F172A', 'merge PR',
    'README.md', 'async/await', 'docker run', 'git clone', 'cargo build'
  ];

  function resizeCanvas() {
    particleCanvas.width = window.innerWidth;
    particleCanvas.height = window.innerHeight;
    if (confettiCanvas) {
      confettiCanvas.width = window.innerWidth;
      confettiCanvas.height = window.innerHeight;
    }
  }

  function createParticles(count) {
    count = count || 100;
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * particleCanvas.width,
        y: Math.random() * particleCanvas.height,
        radius: Math.random() * 1.6 + 0.3,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        baseVx: (Math.random() - 0.5) * 0.25,
        baseVy: (Math.random() - 0.5) * 0.25,
        alpha: Math.random() * 0.45 + 0.08,
        hue: Math.random() > 0.5 ? 195 : 265
      });
    }
  }

  function createCodeSnippets(count) {
    count = count || 10;
    codeSnippets = [];
    for (let i = 0; i < count; i++) {
      codeSnippets.push({
        text: CODE_FRAGMENTS[Math.floor(Math.random() * CODE_FRAGMENTS.length)],
        x: Math.random() * particleCanvas.width,
        y: Math.random() * particleCanvas.height,
        alpha: 0,
        targetAlpha: Math.random() * 0.12 + 0.03,
        speed: Math.random() * 0.12 + 0.04,
        fadeDir: 1,
        size: Math.random() * 3 + 10
      });
    }
  }

  function drawParticles() {
    ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);

    // Smooth light streaks
    for (let i = 0; i < 3; i++) {
      var t = (performance.now() * 0.00006 * particleSpeedMultiplier + i * 1.2) % 1;
      var sx = -100 + t * (particleCanvas.width + 200);
      var sy = particleCanvas.height * (0.2 + i * 0.25);
      var grad = ctx.createLinearGradient(sx - 250, sy, sx + 250, sy);
      var streakAlpha = 0.035 + Math.sin(performance.now() * 0.0008) * 0.015;
      grad.addColorStop(0, 'transparent');
      grad.addColorStop(0.5, 'hsla(' + (195 + i * 35) + ', 100%, 70%, ' + streakAlpha + ')');
      grad.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.moveTo(sx - 250, sy);
      ctx.lineTo(sx + 250, sy);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // Dots
    for (var pi = 0; pi < particles.length; pi++) {
      var p = particles[pi];
      var dx = p.x - mouseX;
      var dy = p.y - mouseY;
      var dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 160) {
        var force = (160 - dist) / 160 * 0.35;
        p.vx += (dx / dist) * force;
        p.vy += (dy / dist) * force;
      }

      p.x += p.vx * particleSpeedMultiplier;
      p.y += p.vy * particleSpeedMultiplier;
      p.vx *= 0.98;
      p.vy *= 0.98;

      // Dampen back toward base velocity
      p.vx += (p.baseVx - p.vx) * 0.01;
      p.vy += (p.baseVy - p.vy) * 0.01;

      if (p.x < 0) p.x = particleCanvas.width;
      if (p.x > particleCanvas.width) p.x = 0;
      if (p.y < 0) p.y = particleCanvas.height;
      if (p.y > particleCanvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'hsla(' + p.hue + ', 80%, 70%, ' + p.alpha + ')';
      ctx.fill();
    }

    // Code snippets
    for (var si = 0; si < codeSnippets.length; si++) {
      var s = codeSnippets[si];
      s.y -= s.speed * particleSpeedMultiplier;
      if (s.y < -30) {
        s.y = particleCanvas.height + 20;
        s.x = Math.random() * particleCanvas.width;
        s.text = CODE_FRAGMENTS[Math.floor(Math.random() * CODE_FRAGMENTS.length)];
      }
      s.alpha += 0.002 * s.fadeDir;
      if (s.alpha >= s.targetAlpha) s.fadeDir = -1;
      if (s.alpha <= 0) { s.fadeDir = 1; s.alpha = 0; }

      ctx.font = s.size + "px 'Space Grotesk', monospace";
      ctx.fillStyle = 'rgba(0, 212, 255, ' + s.alpha + ')';
      ctx.fillText(s.text, s.x, s.y);
    }

    requestAnimationFrame(drawParticles);
  }

  function initParticles() {
    resizeCanvas();
    createParticles();
    createCodeSnippets();
    drawParticles();
  }

  /* ------------------------------------------------
     Magnetic Launch Button
     ------------------------------------------------ */
  function initMagneticButton() {
    var mag = 0.3;

    launchBtn.addEventListener('mousemove', function (e) {
      var rect = launchBtn.getBoundingClientRect();
      var x = e.clientX - rect.left - rect.width / 2;
      var y = e.clientY - rect.top - rect.height / 2;
      gsap.to(launchBtn, { x: x * mag, y: y * mag, duration: 0.3, ease: 'power2.out' });
    });

    launchBtn.addEventListener('mouseleave', function () {
      gsap.to(launchBtn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
    });

    launchBtn.addEventListener('mouseenter', function (e) {
      var ripple = launchBtn.querySelector('.btn-ripple');
      var rect = launchBtn.getBoundingClientRect();
      gsap.set(ripple, { left: e.clientX - rect.left, top: e.clientY - rect.top, width: 0, height: 0, opacity: 0.6 });
      gsap.to(ripple, { width: 350, height: 350, opacity: 0, duration: 0.8, ease: 'power2.out' });
    });
  }

  /* ------------------------------------------------
     Confetti System
     ------------------------------------------------ */
  function launchConfetti() {
    var cCtx = confettiCanvas.getContext('2d');
    var pieces = [];
    var sparks = [];
    var colors = ['#00d4ff', '#a855f7', '#ec4899', '#3b82f6', '#10b981', '#f59e0b', '#ffffff'];
    var cx = confettiCanvas.width / 2;
    var cy = confettiCanvas.height / 2;

    for (var i = 0; i < 250; i++) {
      pieces.push({
        x: cx + (Math.random() - 0.5) * 80,
        y: cy,
        vx: (Math.random() - 0.5) * 20,
        vy: Math.random() * -22 - 4,
        w: Math.random() * 9 + 3,
        h: Math.random() * 5 + 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * 360,
        rotSpd: (Math.random() - 0.5) * 14,
        grav: 0.22 + Math.random() * 0.15,
        alpha: 1
      });
    }

    for (var j = 0; j < 80; j++) {
      var angle = Math.random() * Math.PI * 2;
      var spd = Math.random() * 14 + 4;
      sparks.push({
        x: cx, y: cy,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd,
        r: Math.random() * 2.5 + 0.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        decay: 0.012 + Math.random() * 0.01
      });
    }

    function draw() {
      cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      var alive = false;

      for (var i = 0; i < pieces.length; i++) {
        var c = pieces[i];
        c.vy += c.grav; c.x += c.vx; c.y += c.vy;
        c.vx *= 0.99; c.rot += c.rotSpd; c.alpha -= 0.0025;
        if (c.alpha <= 0) continue;
        alive = true;
        cCtx.save();
        cCtx.translate(c.x, c.y);
        cCtx.rotate(c.rot * Math.PI / 180);
        cCtx.globalAlpha = c.alpha;
        cCtx.fillStyle = c.color;
        cCtx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        cCtx.restore();
      }

      for (var j = 0; j < sparks.length; j++) {
        var s = sparks[j];
        s.x += s.vx; s.y += s.vy; s.vy += 0.06;
        s.alpha -= s.decay;
        if (s.alpha <= 0) continue;
        alive = true;
        cCtx.beginPath();
        cCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        cCtx.globalAlpha = s.alpha;
        cCtx.fillStyle = s.color;
        cCtx.fill();
      }

      cCtx.globalAlpha = 1;
      if (alive) requestAnimationFrame(draw);
    }

    draw();
  }

  /* ------------------------------------------------
     Audio (optional ambient + tension)
     ------------------------------------------------ */
  var audioCtxStarted = false;
  var audioCtx, masterGain;
  var isMuted = true;
  var drones = [];

  function initAudio() {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0;
    masterGain.connect(audioCtx.destination);

    function drone(freq, det, vol) {
      var osc = audioCtx.createOscillator();
      var g = audioCtx.createGain();
      osc.type = 'sine'; osc.frequency.value = freq; osc.detune.value = det;
      g.gain.value = vol;
      osc.connect(g); g.connect(masterGain); osc.start();
      drones.push({ osc: osc, gain: g });
    }

    drone(70, 0, 0.06);
    drone(105, 5, 0.04);
    drone(140, -3, 0.03);
    audioCtxStarted = true;
  }

  function toggleAudio() {
    if (!audioCtxStarted) initAudio();
    isMuted = !isMuted;
    audioToggle.classList.toggle('muted', isMuted);
    gsap.to(masterGain.gain, { value: isMuted ? 0 : 0.5, duration: 0.5 });
  }

  // Rising tension during countdown: increase drone pitch + volume
  function raiseTension(progress) {
    // progress goes from 0 (start) to 1 (end)
    if (!audioCtxStarted || isMuted) return;
    drones.forEach(function (d, i) {
      d.osc.frequency.value = [70, 105, 140][i] * (1 + progress * 0.5);
      d.gain.gain.value = [0.06, 0.04, 0.03][i] * (1 + progress * 2);
    });
  }

  // Short ignition burst
  function playIgnitionSound() {
    if (!audioCtxStarted || isMuted) return;
    var osc = audioCtx.createOscillator();
    var g = audioCtx.createGain();
    osc.type = 'sawtooth'; osc.frequency.value = 80;
    g.gain.value = 0.3;
    osc.connect(g); g.connect(masterGain);
    osc.start();
    osc.frequency.exponentialRampToValueAtTime(800, audioCtx.currentTime + 0.4);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.6);
    osc.stop(audioCtx.currentTime + 0.7);
  }

  /* ------------------------------------------------
     15-SECOND COUNTDOWN
     ------------------------------------------------ */
  var COUNTDOWN_FROM = 15;

  function startCountdown() {
    var count = COUNTDOWN_FROM;
    countdownNumber.textContent = count;
    countdownNumber.setAttribute('data-num', count);

    function tick() {
      if (count < 0) {
        // Countdown done → reveal
        countdownNumber.classList.remove('glitch');
        countdownOverlay.classList.remove('shake');
        triggerReveal();
        return;
      }

      // Update number
      countdownNumber.textContent = count;
      countdownNumber.setAttribute('data-num', count);

      // progress: 0 at start, 1 at end
      var progress = (COUNTDOWN_FROM - count) / COUNTDOWN_FROM;

      // Smooth number entrance with fluid easing
      gsap.fromTo(countdownNumber, {
        scale: 1.15,
        opacity: 0.2,
        filter: 'blur(4px)'
      }, {
        scale: 1,
        opacity: 1,
        filter: 'blur(0px)',
        duration: 0.5,
        ease: 'power3.out'
      });

      // Subtle flicker in later stages
      if (count <= 8) {
        gsap.to(countdownNumber, {
          opacity: 0.5,
          duration: 0.06,
          delay: 0.55,
          yoyo: true,
          repeat: 1,
          ease: 'none'
        });
      }

      // Glitch on last 7 seconds (gradual onset)
      if (count <= 7) {
        countdownNumber.classList.add('glitch');
      }

      // Screen shake on last 4 seconds
      if (count <= 4 && count > 0) {
        countdownOverlay.classList.add('shake');
      }

      // Smoothly rising background glow
      gsap.to(countdownGlow, {
        opacity: progress * 0.55,
        background: 'radial-gradient(circle at center, rgba(0, 212, 255, ' + (progress * 0.12) + ') 0%, rgba(99, 102, 241, ' + (progress * 0.07) + ') 40%, transparent 70%)',
        duration: 0.9,
        ease: 'power2.out'
      });

      // Smoothly increase particle speed
      gsap.to({ val: particleSpeedMultiplier }, {
        val: 1 + progress * 5,
        duration: 0.9,
        ease: 'power1.inOut',
        onUpdate: function () {
          particleSpeedMultiplier = this.targets()[0].val;
        }
      });

      // Audio tension
      raiseTension(progress);

      count--;
      setTimeout(tick, 1000);
    }

    tick();
  }

  /* ------------------------------------------------
     GRAND LAUNCH (Pre-Countdown Transition)
     ------------------------------------------------ */
  var hasLaunched = false;

  function initiateLaunch() {
    if (hasLaunched) return;
    hasLaunched = true;

    var tl = gsap.timeline({ defaults: { ease: 'power3.inOut' } });

    // 1. Background intensifies smoothly
    tl.to(mainContent, {
      filter: 'brightness(1.3)',
      duration: 0.6,
      ease: 'power2.in'
    });

    // 2. Particles accelerate smoothly
    tl.to({ val: 1 }, {
      val: 2.5,
      duration: 0.8,
      ease: 'power2.inOut',
      onUpdate: function () { particleSpeedMultiplier = this.targets()[0].val; }
    }, '-=0.4');

    // 3. Screen slightly zooms
    tl.to(mainContent, {
      scale: 1.03,
      duration: 0.7,
      ease: 'power3.inOut'
    }, '-=0.5');

    // 4. Smooth fade to countdown
    tl.to(mainContent, {
      opacity: 0,
      filter: 'brightness(1.8) blur(6px)',
      duration: 0.6,
      ease: 'power3.in'
    });

    // 5. Countdown overlay fades in
    tl.call(function () {
      countdownOverlay.classList.add('active');
    });

    tl.to(countdownOverlay, {
      opacity: 1,
      duration: 0.6,
      ease: 'power2.out'
    });

    // 6. Start the actual countdown
    tl.call(function () {
      startCountdown();
    }, null, '+=0.3');
  }

  /* ------------------------------------------------
     FINAL REVEAL (After Countdown Hits 0)
     The name is injected into the DOM ONLY here.
     ------------------------------------------------ */
  function triggerReveal() {
    // Fade out countdown
    gsap.to(countdownOverlay, {
      opacity: 0,
      duration: 0.4,
      ease: 'power2.in',
      onComplete: function () {
        countdownOverlay.classList.remove('active');
        countdownOverlay.style.display = 'none';
      }
    });

    // === DYNAMICALLY CREATE REVEAL CONTENT (name never in DOM before this) ===
    revealContent.innerHTML = '';

    // Name wrapper
    var nameWrap = document.createElement('div');
    nameWrap.className = 'reveal-name-wrap';

    var nameEl = document.createElement('h1');
    nameEl.className = 'reveal-name';

    // Build "PSGMX" as individual characters
    var word1 = 'PSGMX';
    for (var i = 0; i < word1.length; i++) {
      var span = document.createElement('span');
      span.className = 'char';
      span.textContent = word1[i];
      nameEl.appendChild(span);
    }

    // Space
    var space = document.createElement('span');
    space.className = 'char';
    space.innerHTML = '&nbsp;';
    nameEl.appendChild(space);

    // Build "Forks" as individual characters with accent
    var word2 = 'Forks';
    for (var j = 0; j < word2.length; j++) {
      var span2 = document.createElement('span');
      span2.className = 'char word-accent';
      span2.textContent = word2[j];
      nameEl.appendChild(span2);
    }

    nameWrap.appendChild(nameEl);
    revealContent.appendChild(nameWrap);

    // Subtitle
    var subtitle = document.createElement('p');
    subtitle.className = 'reveal-subtitle';
    subtitle.textContent = 'Open Source Community · Department of Computer Applications · PSG Tech';
    revealContent.appendChild(subtitle);

    // GitHub logo
    var ghLogo = document.createElement('div');
    ghLogo.className = 'github-logo';
    ghLogo.innerHTML = '<svg viewBox="0 0 98 96" xmlns="http://www.w3.org/2000/svg" class="gh-svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z"/></svg>';
    revealContent.appendChild(ghLogo);

    // GitHub link
    var ghLink = document.createElement('a');
    ghLink.className = 'github-link';
    ghLink.href = 'https://github.com/psgmxforks';
    ghLink.target = '_blank';
    ghLink.rel = 'noopener noreferrer';
    ghLink.textContent = 'github.com/psgmxforks';
    revealContent.appendChild(ghLink);

    // "WE ARE LIVE." text
    var liveText = document.createElement('div');
    liveText.className = 'reveal-live';
    liveText.textContent = 'WE ARE LIVE.';
    revealContent.appendChild(liveText);

    // Now animate the reveal overlay in
    revealOverlay.classList.add('active');

    var tl = gsap.timeline({ delay: 0.3 });

    // Energy burst – smooth expansion
    tl.to(energyBurst, {
      width: '250vmax',
      height: '250vmax',
      opacity: 0.85,
      duration: 1.4,
      ease: 'power4.out'
    });

    tl.to(energyBurst, {
      opacity: 0,
      duration: 1,
      ease: 'power2.inOut'
    }, '-=0.5');

    // Reveal overlay visible
    tl.to(revealOverlay, {
      opacity: 1,
      duration: 0.5,
      ease: 'power2.out'
    }, 0);

    // Ignition sound
    tl.call(function () { playIgnitionSound(); }, null, 0.2);

    // Character stagger reveal – smooth and dramatic
    var chars = nameEl.querySelectorAll('.char');
    tl.to(chars, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.8,
      stagger: 0.07,
      ease: 'power4.out'
    }, '-=0.6');

    // Light sweep
    tl.call(function () { nameWrap.classList.add('sweep'); }, null, '-=0.2');

    // Glow pulse on name after stagger
    tl.to(nameEl, {
      textShadow: '0 0 40px rgba(0, 212, 255, 0.4), 0 0 80px rgba(168, 85, 247, 0.2)',
      duration: 1,
      ease: 'power2.inOut'
    }, '-=0.2');

    // Subtitle
    tl.to(subtitle, {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: 'power3.out'
    }, '-=0.6');

    // GitHub logo
    tl.to(ghLogo, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.8,
      ease: 'power3.out'
    }, '-=0.4');

    // GitHub link
    tl.to(ghLink, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power3.out'
    }, '-=0.3');

    // "WE ARE LIVE."
    tl.to(liveText, {
      opacity: 1,
      scale: 1,
      duration: 1,
      ease: 'power4.out'
    }, '-=0.2');

    // Confetti
    tl.call(function () { launchConfetti(); }, null, '-=0.8');

    // Brighten background smoothly
    tl.to(revealOverlay, {
      background: 'radial-gradient(ellipse at center, rgba(15, 23, 42, 0.88) 0%, rgba(30, 27, 75, 0.93) 100%)',
      duration: 2.5,
      ease: 'power2.inOut'
    }, '-=1.5');

    // Reset particle speed
    particleSpeedMultiplier = 1;
  }

  /* ------------------------------------------------
     Opening Animation Sequence
     ------------------------------------------------ */
  function playOpeningSequence() {
    var tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

    // Preloader line expands smoothly
    tl.to(preloaderLine, { width: '240px', duration: 1, ease: 'power3.out' });
    tl.to(preloaderLine, { width: '100vw', duration: 0.8, ease: 'power3.inOut' });

    // Preloader fades
    tl.to(preloader, {
      opacity: 0, duration: 0.5, ease: 'power2.inOut',
      onComplete: function () { preloader.style.display = 'none'; }
    });

    // Main content visible
    tl.to(mainContent, { opacity: 1, duration: 0.5, ease: 'power2.out' }, '-=0.3');

    // Particle canvas
    tl.to(particleCanvas, { opacity: 1, duration: 1.2, ease: 'power2.inOut' }, '-=0.3');

    // Abstract symbol fades in from blur
    tl.to(abstractSymbol, {
      opacity: 1, filter: 'blur(0px)', duration: 1.5, ease: 'power3.out'
    }, '-=0.8');

    // Tagline lines reveal one by one
    tl.to(taglineLines, {
      opacity: 1, y: 0, duration: 0.8, stagger: 0.25, ease: 'power3.out'
    }, '-=0.7');

    // Launch button appears
    tl.to(launchSection, { opacity: 1, duration: 0.7, ease: 'power2.out' }, '-=0.3');

    // Audio toggle
    tl.to(audioToggle, { opacity: 1, duration: 0.3 }, '-=0.1');
  }

  /* ------------------------------------------------
     Event Listeners
     ------------------------------------------------ */
  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('mousemove', function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  launchBtn.addEventListener('click', initiateLaunch);
  audioToggle.addEventListener('click', toggleAudio);

  /* ------------------------------------------------
     Init
     ------------------------------------------------ */
  function init() {
    initParticles();
    initMagneticButton();

    if (typeof gsap !== 'undefined') {
      playOpeningSequence();
    } else {
      window.addEventListener('load', function () {
        if (typeof gsap !== 'undefined') {
          playOpeningSequence();
        } else {
          preloader.style.display = 'none';
          mainContent.style.opacity = '1';
          particleCanvas.style.opacity = '1';
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
