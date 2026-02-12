/* ================================================
   PSGMX Forks – Grand Reveal v3
   Enhanced animations, richer GSAP, musical audio
   ================================================ */

(function () {
  'use strict';

  /* ------------------------------------------------
     DOM References
     ------------------------------------------------ */
  var preloader = document.getElementById('preloader');
  var preloaderLine = document.getElementById('preloaderLine');
  var bgGrid = document.getElementById('bgGrid');
  var scanLine = document.getElementById('scanLine');
  var particleCanvas = document.getElementById('particleCanvas');
  var ctx = particleCanvas.getContext('2d');
  var mainContent = document.getElementById('mainContent');
  var abstractSymbol = document.getElementById('abstractSymbol');
  var symbolContainer = document.getElementById('symbolContainer');
  var symbolPulse = document.getElementById('symbolPulse');
  var launchSection = document.getElementById('launchSection');
  var launchBtn = document.getElementById('launchBtn');
  var btnOuterRing = document.getElementById('btnOuterRing');
  var taglineBlock = document.getElementById('taglineBlock');
  var taglineLines = document.querySelectorAll('.tagline-line');
  var taglineDivider = document.getElementById('taglineDivider');
  var typingLine = document.getElementById('typingLine');
  var typingText = document.getElementById('typingText');
  var statusBar = document.getElementById('statusBar');
  var orbitRings = document.querySelectorAll('.orbit-ring');
  var orbitDots = document.querySelectorAll('.orbit-dot');
  var cornerDecors = document.querySelectorAll('.corner-decor');
  var ambientOrbs = document.querySelectorAll('.ambient-orb');
  var countdownOverlay = document.getElementById('countdownOverlay');
  var countdownNumber = document.getElementById('countdownNumber');
  var countdownGlow = document.getElementById('countdownGlow');
  var countdownLabel = document.getElementById('countdownLabel');
  var revealOverlay = document.getElementById('revealOverlay');
  var revealContent = document.getElementById('revealContent');
  var energyBurst = document.getElementById('energyBurst');
  var revealRings = document.querySelectorAll('.reveal-ring');
  var confettiCanvas = document.getElementById('confettiCanvas');
  var confettiCtx = confettiCanvas.getContext('2d');
  var audioToggle = document.getElementById('audioToggle');

  /* ------------------------------------------------
     Particle System (Enhanced with connections)
     ------------------------------------------------ */
  var particles = [];
  var codeFragments = [];
  var mouseX = 0, mouseY = 0;
  var particleSpeedMultiplier = 1;
  var PARTICLE_COUNT = 65;
  var CONNECTION_DISTANCE = 120;

  function resizeCanvas() {
    particleCanvas.width = window.innerWidth;
    particleCanvas.height = window.innerHeight;
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function createParticle() {
    return {
      x: Math.random() * particleCanvas.width,
      y: Math.random() * particleCanvas.height,
      size: Math.random() * 2 + 0.5,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: (Math.random() - 0.5) * 0.4,
      opacity: Math.random() * 0.5 + 0.15,
      hue: 195 + Math.random() * 75
    };
  }

  for (var i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(createParticle());
  }

  // Code fragments floating in background
  var codeSnippets = ['fork()', 'git push', 'merge', '0xFF', '{...}', 'async', 'deploy', 'main()', '</>',
    'commit', '$ git', 'pull', 'branch', '=> {}', 'open-source', 'npm run', 'build',
    'const', 'export', 'sudo', './run', '>> log', 'init'];
  for (var j = 0; j < 14; j++) {
    codeFragments.push({
      text: codeSnippets[j % codeSnippets.length],
      x: Math.random() * particleCanvas.width,
      y: Math.random() * particleCanvas.height,
      speedY: -0.15 - Math.random() * 0.2,
      speedX: (Math.random() - 0.5) * 0.15,
      opacity: 0.06 + Math.random() * 0.06,
      size: 9 + Math.random() * 4
    });
  }

  document.addEventListener('mousemove', function (e) {
    mouseX = e.clientX; mouseY = e.clientY;
  });

  function drawParticles() {
    ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);

    // Smooth light streaks
    for (var s = 0; s < 4; s++) {
      var t = (performance.now() * 0.00005 * particleSpeedMultiplier + s * 0.9) % 1;
      var sx = -100 + t * (particleCanvas.width + 200);
      var sy = particleCanvas.height * (0.15 + s * 0.2);
      var grad = ctx.createLinearGradient(sx - 300, sy, sx + 300, sy);
      var streakAlpha = 0.025 + Math.sin(performance.now() * 0.0006 + s) * 0.012;
      grad.addColorStop(0, 'transparent');
      grad.addColorStop(0.5, 'hsla(' + (195 + s * 25) + ', 100%, 70%, ' + streakAlpha + ')');
      grad.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.moveTo(sx - 300, sy);
      ctx.lineTo(sx + 300, sy);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Particles
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      p.x += p.speedX * particleSpeedMultiplier;
      p.y += p.speedY * particleSpeedMultiplier;

      // Mouse interaction
      var dx = mouseX - p.x, dy = mouseY - p.y;
      var dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 140) {
        var force = (140 - dist) / 140 * 0.012;
        p.x -= dx * force;
        p.y -= dy * force;
      }

      if (p.x < -20) p.x = particleCanvas.width + 20;
      if (p.x > particleCanvas.width + 20) p.x = -20;
      if (p.y < -20) p.y = particleCanvas.height + 20;
      if (p.y > particleCanvas.height + 20) p.y = -20;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = 'hsla(' + p.hue + ', 80%, 70%, ' + p.opacity + ')';
      ctx.fill();
    }

    // Connections between nearby particles
    ctx.lineWidth = 0.4;
    for (var a = 0; a < particles.length; a++) {
      for (var b = a + 1; b < particles.length; b++) {
        var pa = particles[a], pb = particles[b];
        var cdx = pa.x - pb.x, cdy = pa.y - pb.y;
        var cdist = Math.sqrt(cdx * cdx + cdy * cdy);
        if (cdist < CONNECTION_DISTANCE) {
          var alpha = (1 - cdist / CONNECTION_DISTANCE) * 0.08;
          ctx.beginPath();
          ctx.moveTo(pa.x, pa.y);
          ctx.lineTo(pb.x, pb.y);
          ctx.strokeStyle = 'rgba(0, 212, 255, ' + alpha + ')';
          ctx.stroke();
        }
      }
    }

    // Code fragments
    ctx.font = '11px "Space Grotesk", monospace';
    for (var k = 0; k < codeFragments.length; k++) {
      var f = codeFragments[k];
      f.x += f.speedX * particleSpeedMultiplier;
      f.y += f.speedY * particleSpeedMultiplier;
      if (f.y < -30) { f.y = particleCanvas.height + 30; f.x = Math.random() * particleCanvas.width; }
      if (f.x < -50) f.x = particleCanvas.width + 50;
      if (f.x > particleCanvas.width + 50) f.x = -50;
      ctx.fillStyle = 'rgba(0, 212, 255, ' + f.opacity + ')';
      ctx.fillText(f.text, f.x, f.y);
    }

    requestAnimationFrame(drawParticles);
  }
  requestAnimationFrame(drawParticles);

  /* ------------------------------------------------
     Text Scramble Effect
     ------------------------------------------------ */
  var scrambleChars = '!<>-_\\/[]{}—=+*^?#_ABCDEFGHIJKLMNOPQR';

  function scrambleText(el, finalText, duration, callback) {
    var length = finalText.length;
    var startTime = performance.now();
    var currentText = '';

    function update() {
      var elapsed = performance.now() - startTime;
      var progress = Math.min(elapsed / duration, 1);
      var revealedChars = Math.floor(progress * length);
      currentText = '';
      for (var i = 0; i < length; i++) {
        if (i < revealedChars) {
          currentText += finalText[i];
        } else if (finalText[i] === ' ') {
          currentText += ' ';
        } else {
          currentText += scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
        }
      }
      el.textContent = currentText;
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = finalText;
        if (callback) callback();
      }
    }
    requestAnimationFrame(update);
  }

  /* ------------------------------------------------
     Typing Effect
     ------------------------------------------------ */
  var typingMessages = [
    'initializing open-source protocols...',
    'connecting to the community...',
    'compiling dreams into reality...',
    'preparing launch sequence...',
    'all systems nominal. ready.'
  ];

  function typeMessage(msgIndex) {
    if (msgIndex >= typingMessages.length) return;
    var msg = typingMessages[msgIndex];
    var charIndex = 0;
    typingText.textContent = '';

    function typeChar() {
      if (charIndex < msg.length) {
        typingText.textContent += msg[charIndex];
        charIndex++;
        setTimeout(typeChar, 30 + Math.random() * 40);
      } else {
        setTimeout(function () {
          gsap.to(typingText, {
            opacity: 0, duration: 0.3,
            onComplete: function () {
              typingText.textContent = '';
              gsap.set(typingText, { opacity: 1 });
              typeMessage(msgIndex + 1);
            }
          });
        }, 1200);
      }
    }
    typeChar();
  }

  /* ------------------------------------------------
     Scan Line Animation
     ------------------------------------------------ */
  function animateScanLine() {
    gsap.set(scanLine, { top: '-2px', opacity: 0 });
    gsap.to(scanLine, {
      top: '100vh', opacity: 0.35,
      duration: 4, ease: 'none',
      onComplete: function () {
        setTimeout(animateScanLine, 2000 + Math.random() * 3000);
      }
    });
  }

  /* ------------------------------------------------
     Confetti System (Enhanced)
     ------------------------------------------------ */
  var confettiPieces = [];
  var sparks = [];

  function launchConfetti() {
    var colors = ['#00d4ff', '#6366f1', '#a855f7', '#ec4899', '#3b82f6',
      '#10b981', '#f59e0b', '#ffffff', '#06b6d4'];
    // Confetti
    for (var i = 0; i < 150; i++) {
      confettiPieces.push({
        x: confettiCanvas.width / 2 + (Math.random() - 0.5) * 200,
        y: confettiCanvas.height / 2,
        vx: (Math.random() - 0.5) * 18,
        vy: -Math.random() * 20 - 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 8 + 3,
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 12,
        decay: 0.97 + Math.random() * 0.02,
        gravity: 0.15
      });
    }
    // Sparks
    for (var j = 0; j < 60; j++) {
      var angle = Math.random() * Math.PI * 2;
      var speed = 4 + Math.random() * 12;
      sparks.push({
        x: confettiCanvas.width / 2,
        y: confettiCanvas.height / 2,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() * 2.5 + 0.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1
      });
    }
    drawConfetti();
  }

  function drawConfetti() {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    var alive = false;

    for (var i = confettiPieces.length - 1; i >= 0; i--) {
      var c = confettiPieces[i];
      c.vy += c.gravity;
      c.vx *= c.decay;
      c.vy *= c.decay;
      c.x += c.vx;
      c.y += c.vy;
      c.rotation += c.rotSpeed;
      var alpha = Math.max(0, 1 - c.y / (confettiCanvas.height + 100));
      if (alpha <= 0 || c.y > confettiCanvas.height + 50) {
        confettiPieces.splice(i, 1);
        continue;
      }
      alive = true;
      confettiCtx.save();
      confettiCtx.translate(c.x, c.y);
      confettiCtx.rotate((c.rotation * Math.PI) / 180);
      confettiCtx.fillStyle = c.color;
      confettiCtx.globalAlpha = alpha;
      confettiCtx.fillRect(-c.size / 2, -c.size / 4, c.size, c.size / 2);
      confettiCtx.restore();
    }

    for (var j = sparks.length - 1; j >= 0; j--) {
      var s = sparks[j];
      s.x += s.vx;
      s.y += s.vy;
      s.life -= 0.02;
      if (s.life <= 0) { sparks.splice(j, 1); continue; }
      alive = true;
      confettiCtx.beginPath();
      confettiCtx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2);
      confettiCtx.fillStyle = s.color;
      confettiCtx.globalAlpha = s.life;
      confettiCtx.fill();
    }

    confettiCtx.globalAlpha = 1;
    if (alive) requestAnimationFrame(drawConfetti);
  }

  /* ------------------------------------------------
     Audio System
     Auto-initializes on launch click for reliable playback.
     ------------------------------------------------ */
  var audioCtxStarted = false;
  var audioCtx, masterGain;
  var isMuted = false;
  var drones = [];
  var baseDroneFreqs = [55, 82.5, 110, 165];
  var baseDroneVols = [0.05, 0.035, 0.025, 0.015];

  function ensureAudioContext() {
    if (audioCtxStarted) return;
    try {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.5;
      masterGain.connect(audioCtx.destination);

      // Ambient drones – richer with 4 voices
      baseDroneFreqs.forEach(function (freq, i) {
        var osc = audioCtx.createOscillator();
        var g = audioCtx.createGain();
        osc.type = i < 2 ? 'sine' : 'triangle';
        osc.frequency.value = freq;
        osc.detune.value = [0, 7, -5, 3][i];
        g.gain.value = baseDroneVols[i];

        // Add subtle tremolo to later drones
        if (i >= 2) {
          var lfo = audioCtx.createOscillator();
          var lfoGain = audioCtx.createGain();
          lfo.frequency.value = 0.3 + i * 0.1;
          lfoGain.gain.value = baseDroneVols[i] * 0.3;
          lfo.connect(lfoGain);
          lfoGain.connect(g.gain);
          lfo.start();
        }

        osc.connect(g);
        g.connect(masterGain);
        osc.start();
        drones.push({ osc: osc, gain: g, baseFreq: freq, baseVol: baseDroneVols[i] });
      });

      audioCtxStarted = true;
      audioToggle.classList.remove('muted');
    } catch (e) {
      audioCtxStarted = false;
    }
  }

  function toggleAudio() {
    if (!audioCtxStarted) {
      ensureAudioContext();
      if (!audioCtxStarted) return;
    }
    isMuted = !isMuted;
    audioToggle.classList.toggle('muted', isMuted);
    masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
    masterGain.gain.linearRampToValueAtTime(isMuted ? 0 : 0.5, audioCtx.currentTime + 0.3);
  }

  // Rising tension during countdown – pitch shift + volume increase
  function raiseTension(progress) {
    if (!audioCtxStarted) return;
    drones.forEach(function (d) {
      var now = audioCtx.currentTime;
      d.osc.frequency.cancelScheduledValues(now);
      d.osc.frequency.linearRampToValueAtTime(d.baseFreq * (1 + progress * 0.8), now + 0.9);
      d.gain.gain.cancelScheduledValues(now);
      d.gain.gain.linearRampToValueAtTime(Math.min(d.baseVol * (1 + progress * 4), 0.3), now + 0.9);
    });
  }

  // Musical countdown tick – plays a descending note
  function playCountdownTick(count) {
    if (!audioCtxStarted) return;
    var now = audioCtx.currentTime;

    // Main tone
    var osc = audioCtx.createOscillator();
    var g = audioCtx.createGain();
    // Musical scale descending: higher counts = higher notes
    var noteFreqs = {
      15: 523, 14: 494, 13: 466, 12: 440, 11: 415, 10: 392,
      9: 370, 8: 349, 7: 330, 6: 311, 5: 293, 4: 261,
      3: 220, 2: 185, 1: 147, 0: 110
    };
    var freq = noteFreqs[count] || 261;
    osc.type = count <= 3 ? 'sawtooth' : 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.7, now + 0.4);
    g.gain.setValueAtTime(count <= 3 ? 0.25 : 0.15, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
    osc.connect(g);
    g.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.55);

    // Sub bass thump
    var sub = audioCtx.createOscillator();
    var sg = audioCtx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(count <= 5 ? 50 : 65, now);
    sub.frequency.exponentialRampToValueAtTime(30, now + 0.25);
    sg.gain.setValueAtTime(count <= 3 ? 0.3 : 0.15, now);
    sg.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    sub.connect(sg);
    sg.connect(masterGain);
    sub.start(now);
    sub.stop(now + 0.35);

    // Click transient for the last 5
    if (count <= 5) {
      var click = audioCtx.createOscillator();
      var cg = audioCtx.createGain();
      click.type = 'square';
      click.frequency.setValueAtTime(1200, now);
      click.frequency.exponentialRampToValueAtTime(200, now + 0.02);
      cg.gain.setValueAtTime(0.08, now);
      cg.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      click.connect(cg);
      cg.connect(masterGain);
      click.start(now);
      click.stop(now + 0.05);
    }
  }

  // Ignition burst at reveal – dramatic multi-layer
  function playIgnitionSound() {
    if (!audioCtxStarted) return;
    var now = audioCtx.currentTime;

    // Layer 1: rising sweep
    var o1 = audioCtx.createOscillator();
    var g1 = audioCtx.createGain();
    o1.type = 'sawtooth';
    o1.frequency.setValueAtTime(50, now);
    o1.frequency.exponentialRampToValueAtTime(2000, now + 0.6);
    g1.gain.setValueAtTime(0.2, now);
    g1.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
    o1.connect(g1); g1.connect(masterGain);
    o1.start(now); o1.stop(now + 0.9);

    // Layer 2: sub bass impact
    var o2 = audioCtx.createOscillator();
    var g2 = audioCtx.createGain();
    o2.type = 'sine';
    o2.frequency.setValueAtTime(35, now);
    g2.gain.setValueAtTime(0.4, now);
    g2.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
    o2.connect(g2); g2.connect(masterGain);
    o2.start(now); o2.stop(now + 0.7);

    // Layer 3: noise burst
    var bufferSize = Math.floor(audioCtx.sampleRate * 0.4);
    var buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    var data = buffer.getChannelData(0);
    for (var i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.2;
    }
    var noise = audioCtx.createBufferSource();
    noise.buffer = buffer;
    var ng = audioCtx.createGain();
    ng.gain.setValueAtTime(0.25, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
    noise.connect(ng); ng.connect(masterGain);
    noise.start(now);

    // Layer 4: triumphant chord (C major)
    var chordFreqs = [261.6, 329.6, 392.0, 523.3];
    chordFreqs.forEach(function (f, idx) {
      var co = audioCtx.createOscillator();
      var cg = audioCtx.createGain();
      co.type = 'sine';
      co.frequency.setValueAtTime(f, now + 0.15);
      cg.gain.setValueAtTime(0, now);
      cg.gain.linearRampToValueAtTime(0.06, now + 0.3);
      cg.gain.linearRampToValueAtTime(0.04, now + 1.5);
      cg.gain.exponentialRampToValueAtTime(0.001, now + 3);
      co.connect(cg); cg.connect(masterGain);
      co.start(now + 0.15);
      co.stop(now + 3.2);
    });
  }

  // Victory shimmer – sustained pad after reveal
  function playVictoryPad() {
    if (!audioCtxStarted) return;
    var now = audioCtx.currentTime;
    var padFreqs = [130.8, 164.8, 196.0, 261.6, 329.6];
    padFreqs.forEach(function (f, idx) {
      var o = audioCtx.createOscillator();
      var g = audioCtx.createGain();
      o.type = 'sine';
      o.frequency.value = f;
      o.detune.value = (Math.random() - 0.5) * 10;
      g.gain.setValueAtTime(0, now);
      g.gain.linearRampToValueAtTime(0.03, now + 2);
      g.gain.linearRampToValueAtTime(0.02, now + 6);
      g.gain.exponentialRampToValueAtTime(0.001, now + 10);
      o.connect(g); g.connect(masterGain);
      o.start(now);
      o.stop(now + 10.5);
    });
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
        countdownNumber.classList.remove('glitch');
        countdownOverlay.classList.remove('shake');
        triggerReveal();
        return;
      }

      countdownNumber.textContent = count;
      countdownNumber.setAttribute('data-num', count);

      var progress = (COUNTDOWN_FROM - count) / COUNTDOWN_FROM;

      // Number entrance animation
      gsap.fromTo(countdownNumber, {
        scale: count <= 3 ? 1.4 : 1.15,
        opacity: 0.1,
        filter: 'blur(6px)',
        rotateX: 30
      }, {
        scale: 1,
        opacity: 1,
        filter: 'blur(0px)',
        rotateX: 0,
        duration: 0.5,
        ease: 'power3.out'
      });

      // Color shift as countdown progresses
      var hue = 195 + progress * 80;
      gsap.to(countdownNumber, {
        color: 'hsl(' + hue + ', 100%, 85%)',
        textShadow: '0 0 30px hsla(' + hue + ', 100%, 60%, 0.4), 0 0 60px hsla(' + (hue + 30) + ', 100%, 50%, 0.2)',
        duration: 0.8, ease: 'power2.out'
      });

      // Flicker in later stages
      if (count <= 8) {
        gsap.to(countdownNumber, {
          opacity: 0.4, duration: 0.06, delay: 0.55,
          yoyo: true, repeat: 1, ease: 'none'
        });
      }

      // Glitch on last 7 seconds
      if (count <= 7) {
        countdownNumber.classList.add('glitch');
      }

      // Screen shake on last 4 seconds
      if (count <= 4 && count > 0) {
        countdownOverlay.classList.add('shake');
      }

      // Rising background glow
      gsap.to(countdownGlow, {
        opacity: progress * 0.55,
        background: 'radial-gradient(circle at center, rgba(0, 212, 255, ' + (progress * 0.15) + ') 0%, rgba(99, 102, 241, ' + (progress * 0.1) + ') 40%, transparent 70%)',
        duration: 0.9, ease: 'power2.out'
      });

      // Particle speed ramp
      gsap.to({ val: particleSpeedMultiplier }, {
        val: 1 + progress * 6,
        duration: 0.9, ease: 'power1.inOut',
        onUpdate: function () {
          particleSpeedMultiplier = this.targets()[0].val;
        }
      });

      // Audio
      playCountdownTick(count);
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

    ensureAudioContext();

    var tl = gsap.timeline({ defaults: { ease: 'power3.inOut' } });

    // 1. Flash the button
    tl.to(launchBtn, {
      boxShadow: '0 0 60px rgba(0,212,255,0.6), 0 0 120px rgba(168,85,247,0.3)',
      borderColor: '#00d4ff',
      duration: 0.3
    });

    // 2. Background intensifies
    tl.to(mainContent, { filter: 'brightness(1.3)', duration: 0.5, ease: 'power2.in' });

    // 3. Particles accelerate
    tl.to({ val: 1 }, {
      val: 3,
      duration: 0.7, ease: 'power2.inOut',
      onUpdate: function () { particleSpeedMultiplier = this.targets()[0].val; }
    }, '-=0.3');

    // 4. Screen zooms
    tl.to(mainContent, { scale: 1.04, duration: 0.6, ease: 'power3.inOut' }, '-=0.4');

    // 5. Flash white
    tl.to(mainContent, {
      opacity: 0, filter: 'brightness(2) blur(8px)',
      duration: 0.5, ease: 'power3.in'
    });

    // 6. Countdown overlay appears
    tl.call(function () { countdownOverlay.classList.add('active'); });

    tl.to(countdownOverlay, { opacity: 1, duration: 0.6, ease: 'power2.out' });

    // Show countdown label
    tl.to(countdownLabel, { opacity: 1, duration: 0.4, ease: 'power2.out' }, '-=0.3');

    // Start countdown
    tl.call(startCountdown);
  }

  /* ------------------------------------------------
     Magnetic hover effect
     ------------------------------------------------ */
  launchBtn.addEventListener('mousemove', function (e) {
    var rect = launchBtn.getBoundingClientRect();
    var bx = e.clientX - rect.left - rect.width / 2;
    var by = e.clientY - rect.top - rect.height / 2;
    gsap.to(launchBtn, {
      x: bx * 0.15, y: by * 0.15,
      duration: 0.4, ease: 'power3.out'
    });
  });

  launchBtn.addEventListener('mouseleave', function () {
    gsap.to(launchBtn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1.2, 0.5)' });
  });

  launchBtn.addEventListener('click', function (e) {
    var ripple = launchBtn.querySelector('.btn-ripple');
    var rect = launchBtn.getBoundingClientRect();
    gsap.set(ripple, {
      left: e.clientX - rect.left, top: e.clientY - rect.top,
      width: 0, height: 0, opacity: 0.6
    });
    gsap.to(ripple, {
      width: 500, height: 500, opacity: 0,
      duration: 0.8, ease: 'power3.out'
    });
    initiateLaunch();
  });

  /* ------------------------------------------------
     THE GRAND REVEAL
     ------------------------------------------------ */
  function triggerReveal() {
    // Fade out countdown
    gsap.to(countdownOverlay, { opacity: 0, duration: 0.5, ease: 'power2.in' });

    // Activate reveal overlay
    revealOverlay.classList.add('active');
    revealOverlay.style.opacity = '1';

    // === Build reveal DOM ===
    // Name wrapper
    var nameWrap = document.createElement('div');
    nameWrap.className = 'reveal-name-wrap';
    var nameEl = document.createElement('div');
    nameEl.className = 'reveal-name';

    var letters = 'PSGMX Forks';
    var words = letters.split(' ');
    words.forEach(function (word, wi) {
      var wordSpan = document.createElement('span');
      wordSpan.className = wi === 1 ? 'word-accent' : '';
      for (var ci = 0; ci < word.length; ci++) {
        var charSpan = document.createElement('span');
        charSpan.className = 'char';
        charSpan.textContent = word[ci];
        wordSpan.appendChild(charSpan);
      }
      nameEl.appendChild(wordSpan);
    });
    nameWrap.appendChild(nameEl);
    revealContent.appendChild(nameWrap);

    // Subtitle
    var subtitle = document.createElement('p');
    subtitle.className = 'reveal-subtitle';
    subtitle.textContent = 'The Open Source Community – PSG Tech';
    subtitle.style.opacity = '0'; subtitle.style.transform = 'translateY(15px)';
    revealContent.appendChild(subtitle);

    // GitHub logo
    var ghLogo = document.createElement('div');
    ghLogo.className = 'github-logo';
    ghLogo.innerHTML = '<svg class="gh-svg" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>';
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

    // === Animate the reveal ===
    var tl = gsap.timeline({ delay: 0.3 });

    // Energy burst
    tl.to(energyBurst, {
      width: '280vmax', height: '280vmax', opacity: 0.8,
      duration: 1.4, ease: 'power4.out'
    });
    tl.to(energyBurst, {
      opacity: 0, duration: 1.2, ease: 'power2.inOut'
    }, '-=0.6');

    // Reveal rings expand
    tl.to(revealRings, {
      opacity: 1, duration: 0.3
    }, 0.2);
    revealRings.forEach(function (ring, i) {
      tl.fromTo(ring, {
        scale: 0.3, opacity: 0
      }, {
        scale: 1 + i * 0.5, opacity: 0.3 - i * 0.08,
        duration: 1.5, ease: 'power3.out'
      }, 0.3 + i * 0.15);
      tl.to(ring, { opacity: 0, duration: 1, ease: 'power2.inOut' }, 1.2 + i * 0.1);
    });

    // Reveal overlay visible
    tl.to(revealOverlay, { opacity: 1, duration: 0.5, ease: 'power2.out' }, 0);

    // Ignition sound
    tl.call(playIgnitionSound, null, 0.1);

    // Character stagger reveal
    var chars = nameEl.querySelectorAll('.char');
    tl.to(chars, {
      opacity: 1, y: 0, scale: 1, rotateX: 0,
      duration: 0.9, stagger: 0.06,
      ease: 'power4.out'
    }, '-=0.8');

    // Light sweep
    tl.call(function () { nameWrap.classList.add('sweep'); }, null, '-=0.3');

    // Subtle glow on name (reduced to not drown "Forks")
    tl.to(nameEl, {
      textShadow: '0 0 15px rgba(0, 212, 255, 0.25), 0 0 30px rgba(168, 85, 247, 0.1)',
      duration: 1.2, ease: 'power2.inOut'
    }, '-=0.3');

    // Subtitle
    tl.to(subtitle, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.7');

    // GitHub logo
    tl.to(ghLogo, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'power3.out' }, '-=0.4');

    // GitHub link
    tl.to(ghLink, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4');

    // "WE ARE LIVE."
    tl.to(liveText, { opacity: 1, scale: 1, duration: 1, ease: 'power4.out' }, '-=0.3');

    // Confetti
    tl.call(launchConfetti, null, '-=0.8');

    // Victory pad
    tl.call(playVictoryPad, null, '-=0.5');

    // Brighten background
    tl.to(revealOverlay, {
      background: 'radial-gradient(ellipse at center, rgba(15, 23, 42, 0.85) 0%, rgba(30, 27, 75, 0.92) 100%)',
      duration: 3, ease: 'power2.inOut'
    }, '-=2');
  }

  /* ------------------------------------------------
     OPENING SEQUENCE (Enhanced)
     ------------------------------------------------ */
  function playOpeningSequence() {
    var tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

    // Preloader line expands
    tl.to(preloaderLine, { width: '200px', duration: 0.8, ease: 'power3.out' });
    tl.to(preloaderLine, { width: '100vw', duration: 0.7, ease: 'power3.inOut' });

    // Preloader fades
    tl.to(preloader, {
      opacity: 0, duration: 0.5, ease: 'power2.inOut',
      onComplete: function () { preloader.style.display = 'none'; }
    });

    // Main content visible
    tl.to(mainContent, { opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=0.3');

    // Background grid fades in
    tl.to(bgGrid, { opacity: 1, duration: 1.5, ease: 'power2.inOut' }, '-=0.4');

    // Ambient orbs
    tl.to(ambientOrbs, { opacity: 1, duration: 2, stagger: 0.3, ease: 'power2.inOut' }, '-=1.2');

    // Start ambient orb floating
    tl.call(function () { animateAmbientOrbs(); }, null, '-=1.5');

    // Particle canvas
    tl.to(particleCanvas, { opacity: 1, duration: 1.2, ease: 'power2.inOut' }, '-=1.5');

    // Start scan line
    tl.call(animateScanLine, null, '-=0.5');

    // Orbit rings fade in
    tl.to(orbitRings, { opacity: 1, duration: 1, stagger: 0.15, ease: 'power2.out' }, '-=1');

    // Orbit dots
    tl.to(orbitDots, { opacity: 1, duration: 0.8, stagger: 0.2, ease: 'power2.out' }, '-=0.6');

    // Abstract symbol fades in from blur
    tl.to(abstractSymbol, {
      opacity: 1, filter: 'blur(0px)', duration: 1.5, ease: 'power3.out'
    }, '-=0.8');

    // Symbol pulse
    tl.to(symbolPulse, { opacity: 1, duration: 0.5 }, '-=0.5');

    // Tagline lines with scramble
    tl.call(function () {
      scrambleText(document.getElementById('tagline1'), 'An Open Source Movement', 800);
    });
    tl.to('.tl-1', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.1');

    // Tagline divider
    tl.to(taglineDivider, { width: '120px', opacity: 0.5, duration: 0.5, ease: 'power3.out' }, '-=0.2');

    tl.call(function () {
      scrambleText(document.getElementById('tagline2'), 'Department of Computer Applications', 600);
    });
    tl.to('.tl-2', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.1');

    tl.call(function () {
      scrambleText(document.getElementById('tagline3'), 'PSG Tech', 400);
    });
    tl.to('.tl-3', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.1');

    // Typing line
    tl.to(typingLine, { opacity: 1, duration: 0.4 }, '-=0.2');
    tl.call(function () { typeMessage(0); });

    // Launch button + outer ring
    tl.to(launchSection, { opacity: 1, duration: 0.7, ease: 'power2.out' }, '-=0.2');
    tl.to(btnOuterRing, { opacity: 1, duration: 0.5 }, '-=0.3');

    // Corner decorations
    tl.to(cornerDecors, { opacity: 0.5, duration: 0.5, stagger: 0.08, ease: 'power2.out' }, '-=0.4');

    // Status bar
    tl.to(statusBar, { opacity: 1, duration: 0.4 }, '-=0.2');

    // Audio toggle
    tl.to(audioToggle, { opacity: 1, duration: 0.3 }, '-=0.1');
  }

  /* ------------------------------------------------
     Ambient orb floating
     ------------------------------------------------ */
  function animateAmbientOrbs() {
    ambientOrbs.forEach(function (orb, i) {
      gsap.to(orb, {
        x: (Math.random() - 0.5) * 80,
        y: (Math.random() - 0.5) * 80,
        duration: 6 + i * 2,
        ease: 'sine.inOut',
        yoyo: true, repeat: -1
      });
    });
  }

  /* ------------------------------------------------
     Event Listeners
     ------------------------------------------------ */
  audioToggle.addEventListener('click', toggleAudio);
  window.addEventListener('load', playOpeningSequence);
})();
