(function() {
  // ---------------------------------------------------------------
  // ABINCODE 🧧
  // ---------------------------------------------------------------

  // --- Namespace Definitions ---
  const _PREFIX = '_alnp_';
  const S_ID_PET = _PREFIX + 'container';
  const S_ID_BUBBLE = _PREFIX + 'bubble';
  const S_ID_OVERLAY = _PREFIX + 'overlay';
  const S_ID_CARD = _PREFIX + 'card';
  const S_ID_CARD_CONTENT = _PREFIX + 'card_content';
  const S_ID_GRADIENT = _PREFIX + 'g';
  const S_ID_PROMPT_INPUT = _PREFIX + 'prompt_input';
  const S_ID_PROMPT_OK = _PREFIX + 'prompt_ok';
  const S_ID_PROMPT_CANCEL = _PREFIX + 'prompt_cancel';
  const S_ID_ALERT_OK = _PREFIX + 'alert_ok';

  const S_CLASS_WRAP = _PREFIX + 'wrap';
  const S_CLASS_PUPIL_L = _PREFIX + 'pupil_l';
  const S_CLASS_PUPIL_R = _PREFIX + 'pupil_r';
  const S_CLASS_BUBBLE_SHOW = _PREFIX + 'show';
  const S_CLASS_BTN = _PREFIX + 'btn';
  const S_CLASS_BTN_PRIMARY = _PREFIX + 'primary';
  const S_CLASS_BTN_GROUP = _PREFIX + 'btn_group';

  function _alnp_bootstrap() {
    // Inject CSS
    const styles = `
      :root {
        --${_PREFIX}size: 100px;
        --${_PREFIX}opacity: 0.85; /* Default opacity */
      }
      /* Pet container */
      #${S_ID_PET} {
        position: fixed;
        left: 0;
        top: 0;
        width: var(--${_PREFIX}size);
        height: var(--${_PREFIX}size);
        z-index: 9999;
        touch-action: none;
        user-select: none;
        -webkit-tap-highlight-color: transparent;
        opacity: var(--${_PREFIX}opacity);
        transition: opacity 0.7s ease-in-out;
        transform: translate(var(--${_PREFIX}x, 50px), var(--${_PREFIX}y, 100px)); /* Use CSS vars for pos */
      }
      #${S_ID_PET}:hover {
        opacity: 1 !important; /* Full opacity on hover */
      }
      #${S_ID_PET} .${S_CLASS_WRAP} {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: transform 0.3s cubic-bezier(.2,.9,.3,1);
      }
      /* SVG skin */
      #${S_ID_PET} svg {
        width: 100%;
        height: 100%;
        filter: drop-shadow(0 6px 16px rgba(0,0,0,0.5));
        transition: transform 260ms cubic-bezier(.2,.9,.3,1);
      }
      /* Moods */
      #${S_ID_PET}[data-mood="curious"] svg { transform: translateY(-3px) scale(1.02); }
      #${S_ID_PET}[data-mood="playful"] svg { transform: rotate(-6deg); }
      #${S_ID_PET}[data-mood="sleepy"] svg { transform: translateY(4px) scale(0.96); opacity:0.9; filter:grayscale(0.1) blur(.2px); }
      #${S_ID_PET}[data-lowpower] svg { opacity:0.8; filter:brightness(.85) saturate(.8); }

      /* Bubble */
      #${S_ID_BUBBLE} {
        position: absolute;
        left: calc(var(--${_PREFIX}size) + 8px);
        top: 6px;
        min-width: 120px;
        max-width: 280px;
        padding: 10px 12px;
        border-radius: 12px;
        font-size: 13px;
        font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
        background: linear-gradient(180deg, rgba(30,30,40,0.8), rgba(20,20,30,0.8));
        backdrop-filter: blur(6px);
        box-shadow: 0 8px 28px rgba(1,6,10,0.5);
        color: #eef;
        border: 1px solid rgba(255,255,255,0.1);
        pointer-events: none;
        transform-origin: left top;
        opacity: 0;
        transform: translateY(8px) scale(.98);
        transition: all 260ms cubic-bezier(.2,.9,.3,1);
        z-index: 10000;
      }
      #${S_ID_BUBBLE}.${S_CLASS_BUBBLE_SHOW} { opacity: 1; transform: none; }
      
      /* Custom Modal (Overlay) */
      #${S_ID_OVERLAY} {
        position: fixed;
        inset: 0;
        z-index: 99998;
        display: none; /* Hidden by default */
        align-items: center;
        justify-content: center;
        background: rgba(0,0,0,0.6);
        backdrop-filter: blur(5px);
        font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
      }
      .${S_ID_CARD} {
        width: 90%;
        max-width: 400px;
        background: linear-gradient(180deg, #1a1f2e 0%, #0f121a 100%);
        border-radius: 14px;
        padding: 16px;
        box-shadow: 0 20px 60px rgba(0,0,0,0.6);
        color: #eef;
        border: 1px solid rgba(255,255,255,0.1);
      }
      .${S_ID_CARD} h3 {
        margin: 0 0 10px;
        font-size: 16px;
        color: #33ffe1;
      }
      .${S_ID_CARD} p {
        margin: 0 0 12px;
        font-size: 14px;
        opacity: 0.9;
      }
      .${S_ID_CARD} input {
        width: 100%;
        padding: 10px;
        border-radius: 8px;
        border: 1px solid rgba(255,255,255,0.1);
        background: rgba(0,0,0,0.2);
        color: #fff;
        font-size: 14px;
        box-sizing: border-box; /* Ensures padding doesn't break layout */
      }
      .${S_CLASS_BTN_GROUP} {
        margin-top: 16px;
        display: flex;
        gap: 8px;
        justify-content: flex-end;
      }
      .${S_CLASS_BTN} {
        background: linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.04));
        border: 1px solid rgba(255,255,255,0.1);
        padding: 8px 12px;
        border-radius: 10px;
        color: #eef;
        font-weight: 600;
        font-size: 13px;
        cursor: pointer;
        transition: all 0.2s ease;
      }
      .${S_CLASS_BTN}:hover {
        background: rgba(51, 255, 225, 0.1);
        border-color: rgba(51, 255, 225, 0.5);
      }
      .${S_CLASS_BTN}.${S_CLASS_BTN_PRIMARY} {
        background: #33ffe1;
        color: #01040a;
        border-color: #33ffe1;
      }
      .${S_CLASS_BTN}.${S_CLASS_BTN_PRIMARY}:hover {
        background: #9ff;
      }
      @media (max-width:520px) {
        :root { --${_PREFIX}size: 88px; }
      }
    `;
    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);

    // Inject Pet HTML
    const petHTML = `
      <div class="${S_CLASS_WRAP}" aria-hidden="true">
        <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <defs>
            <radialGradient id="${S_ID_GRADIENT}" cx="35%" cy="30%">
              <stop offset="0%" stop-color="#9ff" stop-opacity="0.98" />
              <stop offset="100%" stop-color="#03a" stop-opacity="0.12" />
            </radialGradient>
          </defs>
          <g transform="translate(100,100)">
            <path d="M-62,-10 C-72,-66 20,-106 60,-84 C100,-62 100,20 52,70 C12,112 -50,116 -86,68 C-104,38 -42,24 -62,-10Z" fill="#062" />
            <g transform="translate(-20, -8)">
              <circle class="${S_CLASS_PUPIL_L}" r="5" fill="#000" />
            </g>
            <g transform="translate(28, -8)">
              <circle class="${S_CLASS_PUPIL_R}" r="5" fill="#000" />
            </g>
          </g>
        </svg>
      </div>
      <div id="${S_ID_BUBBLE}" aria-hidden="true"></div>
    `;
    const petContainer = document.createElement("div");
    petContainer.id = S_ID_PET;
    petContainer.tabIndex = 0;
    petContainer.role = "button";
    petContainer.ariaLabel = "AI alien companion";
    petContainer.title = "Your AI companion";
    petContainer.innerHTML = petHTML;
    document.body.appendChild(petContainer);

    // Inject Modal HTML
    const modalHTML = `
      <div class="${S_ID_CARD}" role="dialog" aria-modal="true">
        <div id="${S_ID_CARD_CONTENT}"></div>
      </div>
    `;
    const overlayContainer = document.createElement("div");
    overlayContainer.id = S_ID_OVERLAY;
    overlayContainer.ariaHidden = "true";
    overlayContainer.innerHTML = modalHTML;
    document.body.appendChild(overlayContainer);

    // All DOM elements are ready, start the main script
    _alnp_init();
  }

  // ---------------------------------------------------------------
  // Namespaced for smoothness
  // ---------------------------------------------------------------
  
  // MAIN SCRIPT
  
  // Utilities
  const _alnp_$ = (s) => document.querySelector(s);
  const _alnp_$$ = (s) => Array.from(document.querySelectorAll(s));
  const _alnp_STORAGE = '_alnp_state_v4';
  const _alnp_DEFAULTS = {
    name: null,
    pos: { x: 50, y: 100 },
    prefs: { lowPower: 'auto' },
    stats: {}
  };

  function _alnp_saveState() {
    try {
      _alnp_state.pos = _alnp_runtime.pos; // Save current position
      localStorage.setItem(_alnp_STORAGE, JSON.stringify(_alnp_state));
    } catch (e) { /* ignore storage errors */ }
  }
  function _alnp_loadState() {
    try {
      const r = localStorage.getItem(_alnp_STORAGE);
      const data = r ? JSON.parse(r) : JSON.parse(JSON.stringify(_alnp_DEFAULTS));
      if (!data.pos || typeof data.pos.x !== 'number') {
        data.pos = JSON.parse(JSON.stringify(_alnp_DEFAULTS.pos));
      }
      return data;
    } catch (e) {
      return JSON.parse(JSON.stringify(_alnp_DEFAULTS));
    }
  }
  function _alnp_now() { return Date.now(); }
  function _alnp_pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function _alnp_clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  // State
  let _alnp_state = _alnp_loadState();
  const _alnp_runtime = {
    pos: _alnp_state.pos,
    vel: { x: 0, y: 0 },
    lastFrame: null,
    fpsTarget: 30,
    awake: true,
    lastInteraction: _alnp_now(),
    paused: false,
    lowPower: false,
    hidden: false,
    isDragging: false,
    dragOffset: { x: 0, y: 0 },
    tapTime: 0,
    longPressTimer: null,
    target: { x: null, y: null, timeSet: 0, speed: 150 }, // Added target speed
    look: { x: 0, y: 0 },
    lastPointerMove: 0, // For eye control
    lastSelectionTime: 0 // For selection control
  };

  // DOM refs
  let _alnp_pet, _alnp_bubble, _alnp_wrap, _alnp_overlay, _alnp_cardContent;
  let _alnp_sr; // accessibility live region

  // Main Init
  function _alnp_init() {
    // Assign DOM refs *after* bootstrap
    _alnp_pet = _alnp_$('#' + S_ID_PET);
    _alnp_bubble = _alnp_$('#' + S_ID_BUBBLE);
    _alnp_wrap = _alnp_$('.' + S_CLASS_WRAP, _alnp_pet);
    _alnp_overlay = _alnp_$('#' + S_ID_OVERLAY);
    _alnp_cardContent = _alnp_$('#' + S_ID_CARD_CONTENT);
    
    _alnp_sr = document.createElement('div');
    _alnp_sr.setAttribute('aria-live','polite');
    _alnp_sr.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden;';
    document.body.appendChild(_alnp_sr);

    // Initial placement
    _alnp_applyPosition(_alnp_runtime.pos.x, _alnp_runtime.pos.y);

    // --- New: React to Page Refresh ---
    try {
      const navEntries = performance.getEntriesByType("navigation");
      if (navEntries.length > 0 && navEntries[0].type === 'reload') {
        setTimeout(() => {
          _alnp_showBubble(_alnp_pick(['Whoa, dizzy!', 'We just refreshed!', 'Everything spun around!', 'Again! Again!']), 3000);
          _alnp_setMood('playful');
          _alnp_runtime.vel.x += (Math.random() - 0.5) * 300; // Get "shaken"
          _alnp_runtime.vel.y += (Math.random() - 0.5) * 300;
        }, 800);
      } else {
        // Standard greeting
        setTimeout(() => {
          const greet = _alnp_state.name ? `Hello ${_alnp_state.name}!` : 'Hello, friend!';
          _alnp_showBubble(greet + ' I am your new companion. Tap me!', 4000);
        }, 1200);
      }
    } catch(e) { /* fallback for older browsers */
       setTimeout(() => {
          const greet = _alnp_state.name ? `Hello ${_alnp_state.name}!` : 'Hello, friend!';
          _alnp_showBubble(greet + ' I am your new companion. Tap me!', 4000);
        }, 1200);
    }

    // Wire page-awareness
    _alnp_observePageElements();

    // Timers
    setInterval(_alnp_autonomousThought, 4000); // More frequent AI checks

    // Gestures
    _alnp_setupGestures();

    // Page visibility
    document.addEventListener('visibilitychange', () => {
      _alnp_runtime.hidden = document.hidden;
      if (document.hidden) _alnp_enterLowPower('hidden');
      else _alnp_exitLowPower('visible');
    });

    // Battery if available
    if (navigator.getBattery) {
      navigator.getBattery().then(batt => {
        function battUpdate() {
          if (batt.level < 0.22 || (batt.charging === false && batt.dischargingTime < 60 * 10)) {
            _alnp_enterLowPower('battery');
          } else {
            _alnp_exitLowPower('battery');
          }
        }
        batt.addEventListener('levelchange', battUpdate);
        batt.addEventListener('chargingchange', battUpdate);
        battUpdate();
      }).catch(() => {/* ignore */});
    }

    // --- New: React to Text Selection ---
    document.addEventListener('selectionchange', _alnp_handleSelection, { passive: true });

    // Global listeners for user activity (to reset opacity)
    const _alnp_resetIdle = () => {
      _alnp_runtime.lastInteraction = _alnp_now();
      _alnp_pet.style.setProperty(`--${_PREFIX}opacity`, '0.85');
    };
    window.addEventListener('pointermove', _alnp_resetIdle, { passive: true });
    window.addEventListener('scroll', _alnp_resetIdle, { passive: true });
    window.addEventListener('keydown', _alnp_resetIdle, { passive: true });

    // Start RAF loop
    _alnp_runtime.lastFrame = performance.now();
    _alnp_rafLoop(_alnp_runtime.lastFrame);
    
    // Save state on exit
    window.addEventListener('beforeunload', () => _alnp_saveState());
  }

  // ---------------------- Visuals & Custom Modals ----------------------
  function _alnp_setMood(m) { _alnp_pet.dataset.mood = m; }

  let _alnp_bubbleHideTimer = null;
  function _alnp_showBubble(text, duration = 3800) {
    _alnp_bubble.innerHTML = _alnp_escapeHtml(text);
    _alnp_bubble.classList.add(S_CLASS_BUBBLE_SHOW);
    _alnp_bubble.setAttribute('aria-hidden', 'false');
    if (_alnp_bubbleHideTimer) clearTimeout(_alnp_bubbleHideTimer);
    _alnp_bubbleHideTimer = setTimeout(() => {
      _alnp_bubble.classList.remove(S_CLASS_BUBBLE_SHOW);
      _alnp_bubble.setAttribute('aria-hidden', 'true');
      _alnp_bubbleHideTimer = null;
    }, duration);
    _alnp_sr.textContent = text;
  }
  function _alnp_escapeHtml(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

  function _alnp_showCustomPrompt(title, text, defaultValue, callback) {
    _alnp_cardContent.innerHTML = `
      <h3>${_alnp_escapeHtml(title)}</h3>
      <p>${_alnp_escapeHtml(text)}</p>
      <input type="text" id="${S_ID_PROMPT_INPUT}" value="${_alnp_escapeHtml(defaultValue)}">
      <div class="${S_CLASS_BTN_GROUP}">
        <button class="${S_CLASS_BTN}" id="${S_ID_PROMPT_CANCEL}">Cancel</button>
        <button class="${S_CLASS_BTN} ${S_CLASS_BTN_PRIMARY}" id="${S_ID_PROMPT_OK}">OK</button>
      </div>
    `;
    _alnp_overlay.style.display = 'flex';
    _alnp_overlay.setAttribute('aria-hidden', 'false');
    const input = _alnp_$('#' + S_ID_PROMPT_INPUT);
    input.focus();
    input.select();

    const close = (value) => {
      _alnp_overlay.style.display = 'none';
      _alnp_overlay.setAttribute('aria-hidden', 'true');
      _alnp_$('#' + S_ID_PROMPT_OK).removeEventListener('click', okClick);
      _alnp_$('#' + S_ID_PROMPT_CANCEL).removeEventListener('click', cancelClick);
      input.removeEventListener('keydown', keydown);
      callback(value);
    };
    
    const okClick = () => close(input.value);
    const cancelClick = () => close(null);
    const keydown = (e) => {
      if (e.key === 'Enter') okClick();
      if (e.key === 'Escape') cancelClick();
    };

    _alnp_$('#' + S_ID_PROMPT_OK).addEventListener('click', okClick);
    _alnp_$('#' + S_ID_PROMPT_CANCEL).addEventListener('click', cancelClick);
    input.addEventListener('keydown', keydown);
  }

  // ---------------------- Movement & RAF (with throttle) ----------------------
  function _alnp_setNewTarget(forceX = null, forceY = null) {
    const W = window.innerWidth, H = window.innerHeight;
    const pad = 20;
    const petRect = _alnp_pet.getBoundingClientRect();
    _alnp_runtime.target.x = forceX !== null ? forceX : Math.random() * (W - petRect.width - pad * 2) + pad;
    _alnp_runtime.target.y = forceY !== null ? forceY : Math.random() * (H - petRect.height - pad * 2) + pad;
    _alnp_runtime.target.timeSet = _alnp_now();
    // --- New: Dynamic Speed ---
    _alnp_runtime.target.speed = _alnp_pick([100, 150, 250, 400]); // slow, wander, fast, zoom
  }

  function _alnp_rafLoop(ts) {
    if (_alnp_runtime.paused) {
      requestAnimationFrame(_alnp_rafLoop);
      return;
    }
    const dt = (ts - (_alnp_runtime.lastFrame || ts)) / 1000;
    _alnp_runtime.lastFrame = ts;

    const frameBudget = 1 / (_alnp_runtime.fpsTarget || 30);
    const step = Math.min(dt, frameBudget);

    // --- Start Enhanced Movement Logic ---
    if (!_alnp_runtime.isDragging && _alnp_runtime.awake && !_alnp_runtime.lowPower) {
      const targetAge = _alnp_now() - _alnp_runtime.target.timeSet;
      const distToTarget = _alnp_runtime.target.x ? Math.hypot(_alnp_runtime.target.x - _alnp_runtime.pos.x, _alnp_runtime.target.y - _alnp_runtime.pos.y) : 0;
      
      if (!_alnp_runtime.target.x || targetAge > 10000 || (distToTarget < 50 && targetAge > 1500)) {
        _alnp_setNewTarget();
        _alnp_setMood('playful');
      }
      
      if (_alnp_runtime.target.x && distToTarget > 1) {
        const dx = _alnp_runtime.target.x - _alnp_runtime.pos.x;
        const dy = _alnp_runtime.target.y - _alnp_runtime.pos.y;
        // --- Use Dynamic Speed ---
        const steerForce = _alnp_runtime.target.speed || 150;
        const steerX = (dx / distToTarget) * steerForce;
        const steerY = (dy / distToTarget) * steerForce;
        
        _alnp_runtime.vel.x += steerX * step;
        _alnp_runtime.vel.y += steerY * step;
      }
    }

    const friction = (_alnp_runtime.awake && !_alnp_runtime.isDragging) ? 0.96 : 0.90;
    _alnp_runtime.vel.x *= friction;
    _alnp_runtime.vel.y *= friction;

    _alnp_runtime.pos.x += _alnp_runtime.vel.x * step;
    _alnp_runtime.pos.y += _alnp_runtime.vel.y * step;

    // clamp to viewport
    const pad = 8;
    const W = window.innerWidth, H = window.innerHeight;
    const petRect = _alnp_pet.getBoundingClientRect();
    if(_alnp_runtime.pos.x < pad) { _alnp_runtime.pos.x = pad; _alnp_runtime.vel.x *= -0.5; }
    if(_alnp_runtime.pos.x + petRect.width > W - pad) { _alnp_runtime.pos.x = W - pad - petRect.width; _alnp_runtime.vel.x *= -0.5; }
    if(_alnp_runtime.pos.y < pad) { _alnp_runtime.pos.y = pad; _alnp_runtime.vel.y *= -0.5; }
    if(_alnp_runtime.pos.y + petRect.height > H - pad) { _alnp_runtime.pos.y = H - pad - petRect.height; _alnp_runtime.vel.y *= -0.5; }

    // limit speed
    const maxSpeed = (_alnp_runtime.target.speed || 150) * 1.5; // Dynamic max speed
    _alnp_runtime.vel.x = _alnp_clamp(_alnp_runtime.vel.x, -maxSpeed, maxSpeed);
    _alnp_runtime.vel.y = _alnp_clamp(_alnp_runtime.vel.y, -maxSpeed, maxSpeed);

    // apply transform
    _alnp_applyPosition(_alnp_runtime.pos.x, _alnp_runtime.pos.y);

    const speed = Math.hypot(_alnp_runtime.vel.x, _alnp_runtime.vel.y);
    const scale = 1 - _alnp_clamp(speed / 1500, 0, 0.15);
    const rotation = _alnp_clamp(_alnp_runtime.vel.x * 0.05, -20, 20);
    _alnp_wrap.style.transform = `rotate(${rotation}deg) scale(${scale})`;
    
    _alnp_maybeLookAtCursor();

    if(!_alnp_runtime.lowPower && !_alnp_runtime.hidden) {
      requestAnimationFrame(_alnp_rafLoop);
    } else {
      setTimeout(()=> requestAnimationFrame(_alnp_rafLoop), 1000 / Math.max(5, _alnp_runtime.fpsTarget/3));
    }
  }

  function _alnp_applyPosition(x,y) {
    // Use CSS variables for position, which can be more performant
    _alnp_pet.style.setProperty(`--${_PREFIX}x`, x + 'px');
    _alnp_pet.style.setProperty(`--${_PREFIX}y`, y + 'px');
  }

  // ---------------------- Look at pointer (Smoothed + Return-to-Center) ----------------------
  let _alnp_lastPointer = {x:null,y:null};
  function _alnp_maybeLookAtCursor() {
    const eyes = _alnp_$$('.' + S_CLASS_PUPIL_L + ', .' + S_CLASS_PUPIL_R, _alnp_pet);
    if(!eyes.length) return;
    
    let targetX = null, targetY = null;
    
    // --- New: Only look at pointer if it moved recently ---
    if(_alnp_lastPointer.x !== null && (_alnp_now() - _alnp_runtime.lastPointerMove) < 3000){
      targetX = _alnp_lastPointer.x; targetY = _alnp_lastPointer.y;
    } else {
      // Pointer is idle, stop tracking it
      _alnp_lastPointer.x = null; _alnp_lastPointer.y = null; 
      
      const active = document.activeElement;
      if(active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable)){
        const r = active.getBoundingClientRect();
        targetX = r.left + r.width/2; targetY = r.top + r.height/2;
      }
    }

    let targetDX = 0, targetDY = 0;
    if(targetX !== null) {
      const rect = _alnp_pet.getBoundingClientRect();
      const cx = rect.left + rect.width/2, cy = rect.top + rect.height/2;
      // Eyes are simpler, max offset is smaller
      targetDX = _alnp_clamp((targetX - cx)/25, -4, 4);
      targetDY = _alnp_clamp((targetY - cy)/30, -3, 3);
    }
    
    _alnp_runtime.look.x += (targetDX - _alnp_runtime.look.x) * 0.1; // Lerp
    _alnp_runtime.look.y += (targetDY - _alnp_runtime.look.y) * 0.1;
    
    if (Math.abs(_alnp_runtime.look.x) < 0.1) _alnp_runtime.look.x = 0;
    if (Math.abs(_alnp_runtime.look.y) < 0.1) _alnp_runtime.look.y = 0;

    eyes.forEach((el,i)=>{
      // Apply translate *within* the eye's transform group
      el.style.transform = `translate(${_alnp_runtime.look.x}px, ${_alnp_runtime.look.y}px)`;
    });
  }
  // --- New: Track *when* the pointer moved ---
  window.addEventListener('pointermove', e => { 
    _alnp_lastPointer.x = e.clientX; 
    _alnp_lastPointer.y = e.clientY; 
    _alnp_runtime.lastPointerMove = _alnp_now();
  }, {passive:true});

  // ---------------------- Page-awareness ----------------------
  function _alnp_observePageElements() {
    const autoWatch = ['button','a','input','img','[role="button"]', 'h1', 'h2'];
    autoWatch.forEach(sel => {
      _alnp_$$(sel).forEach(_alnp_bindElement);
      try {
        const mo = new MutationObserver(muts => {
          muts.forEach(m => {
            m.addedNodes && m.addedNodes.forEach(n => {
              if(n.nodeType === 1 && n.matches && n.matches(sel)) _alnp_bindElement(n);
              if(n.nodeType === 1) _alnp_$$(sel, n).forEach(_alnp_bindElement);
            });
          });
        });
        mo.observe(document.body, {childList:true, subtree:true});
      } catch (e) { /* mutation observer might fail in some envs */ }
    });
  }

  function _alnp_bindElement(el) {
    if(el.__alienBound) return;
    el.__alienBound = true;
    el.addEventListener('click', e => {
      _alnp_runtime.lastInteraction = _alnp_now();
      _alnp_commentOnElement(el);
    }, {passive:true});
    el.addEventListener('focus', e => {
      _alnp_runtime.lastInteraction = _alnp_now();
      _alnp_setMood('curious');
      _alnp_showBubble('You focused an element. I see it 👀', 1400);
    }, {passive:true});
  }

  function _alnp_commentOnElement(el) {
    const tag = el.tagName.toLowerCase();
    let msg = 'Nice click!';
    if(tag === 'button' || el.getAttribute('role') === 'button'){
      const txt = el.innerText || el.value || el.getAttribute('aria-label') || 'a button';
      msg = `You clicked ${_alnp_short(txt)}!`;
    } else if(tag === 'a'){
      msg = `Following a link...`;
    } else if(tag === 'input' || tag === 'textarea'){
      msg = 'Typing detected!';
    } else if(tag === 'img'){
      msg = 'That\'s a cool image!';
    }
    _alnp_showBubble(msg, 2400);
    _alnp_setMood('playful');

    // Fly towards the clicked element
    try {
      const r = el.getBoundingClientRect();
      const petRect = _alnp_pet.getBoundingClientRect();
      const targetX = r.left + (r.width / 2) - (petRect.width / 2);
      const targetY = (r.top > window.innerHeight / 2) 
        ? r.top - petRect.height - 20 // go above
        : r.bottom + 20; // go below
      
      const finalX = _alnp_clamp(targetX, 20, window.innerWidth - petRect.width - 20);
      const finalY = _alnp_clamp(targetY, 20, window.innerHeight - petRect.height - 20);
      
      _alnp_setNewTarget(finalX, finalY);
    } catch(e) { /* ignore errors */ }
  }
  function _alnp_short(s, n=20){ s = String(s||'').trim(); return s.length > n ? s.slice(0,n-1) + '…' : s; }

  // ---------------------- New Gestures ----------------------
  function _alnp_setupGestures() {
    let dragStartTime = 0;
    _alnp_pet.addEventListener('pointerdown', e => {
      if (e.button !== 0) return; // Only main click
      _alnp_pet.setPointerCapture(e.pointerId);
      _alnp_runtime.isDragging = true;
      dragStartTime = _alnp_now();
      _alnp_runtime.dragOffset.x = e.clientX - _alnp_runtime.pos.x;
      _alnp_runtime.dragOffset.y = e.clientY - _alnp_runtime.pos.y;
      _alnp_runtime.lastInteraction = _alnp_now();
      
      const dt = _alnp_now() - _alnp_runtime.tapTime;
      _alnp_runtime.tapTime = _alnp_now();
      if(dt < 300){
        clearTimeout(_alnp_runtime.longPressTimer);
        _alnp_runtime.tapTime = 0;
        _alnp_changeName(); // Double-tap action
      }
      
      _alnp_runtime.longPressTimer = setTimeout(()=> {
        if (!_alnp_runtime.isDragging) {
          _alnp_toggleAwake(); // Long-press action
        }
      }, 800);
    }, {passive:true});

    window.addEventListener('pointermove', e => {
      if(_alnp_runtime.isDragging){
        if (_alnp_now() - dragStartTime < 150) {
            const moveDist = Math.hypot(e.clientX - (_alnp_runtime.pos.x + _alnp_runtime.dragOffset.x), e.clientY - (_alnp_runtime.pos.y + _alnp_runtime.dragOffset.y));
            if (moveDist < 5) return;
        }
        
        clearTimeout(_alnp_runtime.longPressTimer);
        _alnp_runtime.pos.x = e.clientX - _alnp_runtime.dragOffset.x;
        _alnp_runtime.pos.y = e.clientY - _alnp_runtime.dragOffset.y;
      }
    }, {passive:true});

    window.addEventListener('pointerup', e => {
      clearTimeout(_alnp_runtime.longPressTimer);
      if(_alnp_runtime.isDragging){
        _alnp_runtime.isDragging = false;
        try{ _alnp_pet.releasePointerCapture && _alnp_pet.releasePointerCapture(e.pointerId); }catch(e){}
        _alnp_saveState(); // Save position after drag
        
        const dragDuration = _alnp_now() - dragStartTime;
        const moveDist = Math.hypot(e.clientX - (_alnp_runtime.pos.x + _alnp_runtime.dragOffset.x), e.clientY - (_alnp_runtime.pos.y + _alnp_runtime.dragOffset.y));
        
        if (dragDuration < 200 && moveDist < 10) {
           // Single tap
           const greetings = ['Hi!', 'Hello!', 'What\'s up?', '...Ok.', 'You tapped me!'];
           _alnp_showBubble(_alnp_pick(greetings), 2000);
           _alnp_setMood('playful');
        }
      }
    }, {passive:true});
  }
  
  function _alnp_changeName(){
    _alnp_showCustomPrompt(
      'Change Name',
      'What would you like to call me?',
      _alnp_state.name || '',
      (n) => {
        if (n !== null) {
          _alnp_state.name = String(n).slice(0, 24).trim() || null;
          _alnp_saveState();
          _alnp_showBubble(_alnp_state.name ? `Got it, ${_alnp_state.name}.` : '...Ok, "friend" it is.');
        }
      }
    );
  }

  // ---------------------- Awake / Sleep & power ----------------------
  function _alnp_toggleAwake(forceAwake) {
    _alnp_runtime.awake = (typeof forceAwake === 'boolean') ? forceAwake : !_alnp_runtime.awake;
    if(!_alnp_runtime.awake){
      _alnp_setMood('sleepy');
      _alnp_showBubble('Zzz… Napping. Long-press to wake me.');
    } else {
      _alnp_setMood('curious');
      _alnp_showBubble('...Ok, I\'m awake.');
      _alnp_setNewTarget();
    }
  }

  function _alnp_enterLowPower(reason) {
    _alnp_runtime.lowPower = true;
    _alnp_runtime.fpsTarget = 6;
    _alnp_pet.setAttribute('data-lowpower','1');
    if(reason !== 'hidden') {
      _alnp_showBubble('Low power mode. ...Ok.');
    }
  }

  function _alnp_exitLowPower(reason) {
    _alnp_runtime.lowPower = false;
    _alnp_runtime.fpsTarget = 30;
    _alnp_pet.removeAttribute('data-lowpower');
  }
  
  // ---------------------- New: React to Selection ----------------------
  function _alnp_handleSelection() {
    if (_alnp_now() - _alnp_runtime.lastSelectionTime < 5000) return; // Throttle
    try {
      const selection = document.getSelection();
      if (selection && selection.toString().length > 10) { // Only on non-trivial selections
        _alnp_runtime.lastSelectionTime = _alnp_now();
        _alnp_showBubble(_alnp_pick(['...You\'re reading that?', 'You selected text.', '...Interesting.', 'Good find.']), 2500);
        _alnp_setMood('curious');
        
        // Fly to the selection
        const r = selection.getRangeAt(0).getBoundingClientRect();
        const petRect = _alnp_pet.getBoundingClientRect();
        const targetX = r.left + (r.width / 2) - (petRect.width / 2);
        const targetY = r.top - petRect.height - 10;
        _alnp_setNewTarget(
          _alnp_clamp(targetX, 20, window.innerWidth - petRect.width - 20),
          _alnp_clamp(targetY, 20, window.innerHeight - petRect.height - 20)
        );
      }
    } catch(e) { /* Fails silently if selection is complex */ }
  }

  // ---------------------- Enhanced Autonomous AI ----------------------
  function _alnp_autonomousThought() {
    const idleTime = _alnp_now() - _alnp_runtime.lastInteraction;

    // Fade out when user is idle
    if (idleTime > 30000 && _alnp_pet.style.getPropertyValue(`--${_PREFIX}opacity`) !== '0.3') {
      _alnp_pet.style.setProperty(`--${_PREFIX}opacity`, '0.3');
    }

    if(_alnp_runtime.awake && !_alnp_runtime.lowPower && !_alnp_runtime.isDragging){
      if (idleTime > 90000 && _alnp_pet.dataset.mood !== 'sleepy') {
        _alnp_setMood('sleepy');
        _alnp_showBubble('...Getting bored. Napping.');
      }
      // Scan for elements
      else if (Math.random() < 0.15) {
        const interestingElements = _alnp_$$('button, a, img, h1, h2, [role="button"]');
        if (interestingElements.length > 0) {
          const el = _alnp_pick(interestingElements);
          try {
            const r = el.getBoundingClientRect();
            if (r.top > 0 && r.left > 0 && r.bottom < window.innerHeight && r.right < window.innerWidth) {
                const petRect = _alnp_pet.getBoundingClientRect();
                const targetX = r.left + (r.width / 2) - (petRect.width / 2);
                const targetY = r.top - petRect.height - 10;
                
                _alnp_setNewTarget(
                  _alnp_clamp(targetX, 20, window.innerWidth - petRect.width - 20),
                  _alnp_clamp(targetY, 20, window.innerHeight - petRect.height - 20)
                );
                
                const comments = ['...What\'s this?', '...Checking this out.', '...Hmph.', '...Looking here.'];
                _alnp_showBubble(_alnp_pick(comments), 2500);
                _alnp_setMood('curious');
            }
          } catch(e) { /* element might not be layout-complete */ }
        }
      }
      // Random hop
      else if (Math.random() < 0.05) {
        _alnp_runtime.vel.y -= (100 + Math.random() * 50); // Hop!
        _alnp_runtime.vel.x += (Math.random() - 0.5) * 60;
        _alnp_setMood('playful');
      }
    }
  }

  // ---------------------------------------------------------------
  // Stabilized by ChatGPT5 - START THE PET 
  // ---------------------------------------------------------------
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', _alnp_bootstrap);
  } else {
    _alnp_bootstrap();
  }

})();
