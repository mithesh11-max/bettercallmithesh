/* ═════════════════════════════════════════════════════════════════════
   AMEXO AI CORE — UI CONTROLLER & REACTIVE CANVAS INTELLIGENCE CORE
   Visual HUD · Canvas Telemetry · Safe Message Renderer · Terminal Input
═════════════════════════════════════════════════════════════════════ */

(function(root) {
  'use strict';

  // ────────────────────────────────────────────────────────────
  // 1. REACTIVE CIRCULAR INTELLIGENCE CORE CANVAS
  // ────────────────────────────────────────────────────────────
  class AmexoVisualCore {
    constructor(canvasId) {
      this.canvas = document.getElementById(canvasId);
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext('2d');
      this.state = 'IDLE'; // IDLE | LISTENING | PROCESSING | RESPONDING | ERROR
      this.angle = 0;
      this.pulse = 0;
      this.mouseX = -9999;
      this.mouseY = -9999;
      this.particles = [];
      this.isHovered = false;

      this.initDimensions();
      this.initParticles();
      this.bindEvents();
      this.animate = this.animate.bind(this);
      requestAnimationFrame(this.animate);
    }

    initDimensions() {
      if (!this.canvas) return;
      const rect = this.canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      this.width = rect.width || 200;
      this.height = rect.height || 200;
      this.canvas.width = this.width * dpr;
      this.canvas.height = this.height * dpr;
      this.ctx.scale(dpr, dpr);
    }

    initParticles() {
      this.particles = [];
      const count = 36;
      for (let i = 0; i < count; i++) {
        const rad = 25 + Math.random() * 55;
        const a = Math.random() * Math.PI * 2;
        this.particles.push({
          x: Math.cos(a) * rad,
          y: Math.sin(a) * rad,
          radius: rad,
          angle: a,
          speed: (0.008 + Math.random() * 0.018) * (Math.random() < 0.5 ? 1 : -1),
          char: Math.random() < 0.5 ? '0' : '1',
          alpha: 0.25 + Math.random() * 0.65,
          scrambleTimer: Math.floor(Math.random() * 40)
        });
      }
    }

    bindEvents() {
      window.addEventListener('resize', () => this.initDimensions(), { passive: true });
      this.canvas.addEventListener('mousemove', e => {
        const rect = this.canvas.getBoundingClientRect();
        this.mouseX = e.clientX - rect.left - (this.width / 2);
        this.mouseY = e.clientY - rect.top - (this.height / 2);
        this.isHovered = true;
      }, { passive: true });

      this.canvas.addEventListener('mouseleave', () => {
        this.mouseX = -9999;
        this.mouseY = -9999;
        this.isHovered = false;
      }, { passive: true });
    }

    setState(newState) {
      this.state = newState;
    }

    getColors() {
      const mode = document.documentElement.getAttribute('data-mode') || 'reactor';
      if (mode === 'critical') {
        return {
          primary: '#FF2222',
          secondary: '#FF5555',
          dim: 'rgba(255, 34, 34, 0.25)',
          glow: 'rgba(255, 34, 34, 0.65)',
          particle: '#FFAAAA'
        };
      }
      return {
        primary: '#00FF33',
        secondary: '#00FFA2',
        dim: 'rgba(0, 255, 51, 0.22)',
        glow: 'rgba(0, 255, 51, 0.65)',
        particle: '#A6FFB8'
      };
    }

    animate() {
      if (!this.canvas || !this.ctx) return;
      const ctx = this.ctx;
      const W = this.width;
      const H = this.height;
      const cx = W / 2;
      const cy = H / 2;
      const colors = this.getColors();

      ctx.clearRect(0, 0, W, H);
      ctx.save();
      ctx.translate(cx, cy);

      // Speed modifier based on state
      let rotSpeed = 0.012;
      if (this.state === 'PROCESSING') rotSpeed = 0.055;
      else if (this.state === 'RESPONDING') rotSpeed = 0.028;
      else if (this.state === 'LISTENING') rotSpeed = 0.022;

      this.angle += rotSpeed;
      this.pulse += 0.04;
      const breathing = Math.sin(this.pulse) * 4;

      // 1. Outer Telemetry Notched Ring
      ctx.strokeStyle = colors.dim;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, 75, 0, Math.PI * 2);
      ctx.stroke();

      // Outer radial ticks
      const ticks = 16;
      for (let i = 0; i < ticks; i++) {
        const a = (i / ticks) * Math.PI * 2 + this.angle * 0.4;
        const x1 = Math.cos(a) * 72;
        const y1 = Math.sin(a) * 72;
        const x2 = Math.cos(a) * 78;
        const y2 = Math.sin(a) * 78;
        ctx.strokeStyle = (i % 4 === 0) ? colors.primary : colors.dim;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      // 2. Rotating Segmented Inner Arcs
      ctx.save();
      ctx.rotate(-this.angle);
      ctx.strokeStyle = colors.primary;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 58 + breathing * 0.4, 0, Math.PI * 0.45);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, 58 + breathing * 0.4, Math.PI, Math.PI * 1.45);
      ctx.stroke();
      ctx.restore();

      // 3. Radar Sweep Indicator
      ctx.save();
      ctx.rotate(this.angle * 1.5);
      const sweepGrad = ctx.createLinearGradient(0, 0, 48, 48);
      sweepGrad.addColorStop(0, colors.glow);
      sweepGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = sweepGrad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 48, 0, Math.PI * 0.35);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // 4. Floating Binary Telemetry (Strictly 0 and 1)
      ctx.font = '9px "JetBrains Mono", monospace';
      for (let j = 0; j < this.particles.length; j++) {
        const p = this.particles[j];
        p.angle += p.speed;
        p.scrambleTimer--;
        if (p.scrambleTimer <= 0) {
          p.char = Math.random() < 0.5 ? '0' : '1';
          p.scrambleTimer = 25 + Math.floor(Math.random() * 50);
        }

        // Mouse proximity reaction (120px)
        let px = Math.cos(p.angle) * p.radius;
        let py = Math.sin(p.angle) * p.radius;

        if (this.isHovered) {
          const dx = px - this.mouseX;
          const dy = py - this.mouseY;
          const dist = Math.hypot(dx, dy);
          if (dist < 60 && dist > 1) {
            const force = (1 - dist / 60) * 8;
            px += (dx / dist) * force;
            py += (dy / dist) * force;
          }
        }

        ctx.fillStyle = colors.particle;
        ctx.globalAlpha = p.alpha;
        ctx.fillText(p.char, px - 3, py + 3);
      }
      ctx.globalAlpha = 1.0;

      // 5. Central Pulsing Core
      const coreR = Math.max(10, 18 + breathing);
      const coreGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, coreR);
      coreGrad.addColorStop(0, '#FFFFFF');
      coreGrad.addColorStop(0.3, colors.primary);
      coreGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(0, 0, coreR, 0, Math.PI * 2);
      ctx.fill();

      // Core center coordinate text
      ctx.fillStyle = colors.primary;
      ctx.font = '8px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(this.state, 0, 3);

      ctx.restore();
      requestAnimationFrame(this.animate);
    }
  }

  // ────────────────────────────────────────────────────────────
  // 2. SAFE MARKDOWN-TO-HTML RENDERER & SANITIZER
  // ────────────────────────────────────────────────────────────
  function sanitizeHTML(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function renderFormattedResponse(rawText) {
    if (!rawText) return '';
    // 1. Escape unsafe HTML tags first
    let safe = sanitizeHTML(rawText);

    // 2. Code blocks (```code```)
    safe = safe.replace(/```([a-z0-9_-]*)\n?([\s\S]*?)```/gi, (match, lang, code) => {
      return `<pre class="amexo-code-block"><code>${code.trim()}</code></pre>`;
    });

    // 3. Inline code (`code`)
    safe = safe.replace(/`([^`]+)`/g, '<code class="amexo-inline-code">$1</code>');

    // 4. Bold (**text**)
    safe = safe.replace(/\*\*([^*]+)\*\*/g, '<strong style="color:var(--sys-primary)">$1</strong>');

    // 5. Bullet list items (• or - )
    safe = safe.replace(/^[•\-]\s+(.+)$/gm, '<li>$1</li>');
    safe = safe.replace(/(<li>[\s\S]*?<\/li>)/g, '<ul class="amexo-list">$1</ul>');

    // 6. Numbered lists (1. )
    safe = safe.replace(/^[0-9]+\.\s+(.+)$/gm, '<li>$1</li>');

    // 7. Linebreaks to paragraphs
    const paragraphs = safe.split(/\n{2,}/).map(p => {
      if (p.startsWith('<pre') || p.startsWith('<ul')) return p;
      return `<p>${p.replace(/\n/g, '<br>')}</p>`;
    });

    return paragraphs.join('');
  }

  // ────────────────────────────────────────────────────────────
  // 3. TYPEWRITER ANIMATION ENGINE (WITH INSTANT SKIP ON CLICK)
  // ────────────────────────────────────────────────────────────
  function typewriteMessage(targetEl, formattedHtml, onComplete) {
    targetEl.innerHTML = '';
    const temp = document.createElement('div');
    temp.innerHTML = formattedHtml;
    const fullText = temp.innerText || temp.textContent || '';
    let charIdx = 0;
    let isSkipped = false;

    function revealInstantly() {
      if (isSkipped) return;
      isSkipped = true;
      targetEl.innerHTML = formattedHtml;
      targetEl.removeEventListener('click', revealInstantly);
      if (onComplete) onComplete();
    }

    targetEl.addEventListener('click', revealInstantly);

    const speed = Math.max(6, Math.min(16, Math.floor(1200 / (fullText.length || 1))));

    function step() {
      if (isSkipped) return;
      charIdx += 2;
      if (charIdx < fullText.length) {
        targetEl.textContent = fullText.slice(0, charIdx) + '█';
        setTimeout(step, speed);
      } else {
        targetEl.innerHTML = formattedHtml;
        targetEl.removeEventListener('click', revealInstantly);
        if (onComplete) onComplete();
      }
    }
    step();
  }

  // ────────────────────────────────────────────────────────────
  // 4. AMEXO UI MASTER CONTROLLER
  // ────────────────────────────────────────────────────────────
  class AmexoUIController {
    constructor() {
      this.engine = root.amexoInstance || root.initAmexoEngine();
      this.history = [];
      this.historyIdx = -1;

      // Initialize visual core
      this.visualCore = new AmexoVisualCore('amexo-visual-core-canvas');

      // Bind input elements
      this.initInputs();
      this.initShortcuts();
      this.initQuickChips();
    }

    initInputs() {
      const inlineForm = document.getElementById('inline-chat-form');
      const inlineInput = document.getElementById('inline-chat-input');
      const inlineLog = document.getElementById('inline-chat-log');

      const modalForm = document.getElementById('modal-chat-form');
      const modalInput = document.getElementById('modal-chat-input');
      const modalLog = document.getElementById('modal-chat-log');

      if (inlineForm && inlineInput && inlineLog) {
        inlineForm.addEventListener('submit', e => {
          e.preventDefault();
          this.submitQuery(inlineInput, inlineLog);
        });
        this.bindHistory(inlineInput);
      }

      if (modalForm && modalInput && modalLog) {
        modalForm.addEventListener('submit', e => {
          e.preventDefault();
          this.submitQuery(modalInput, modalLog);
        });
        this.bindHistory(modalInput);
      }
    }

    bindHistory(inputEl) {
      inputEl.addEventListener('keydown', e => {
        if (e.key === 'ArrowUp') {
          if (this.history.length > 0 && this.historyIdx < this.history.length - 1) {
            this.historyIdx++;
            inputEl.value = this.history[this.history.length - 1 - this.historyIdx];
          }
        } else if (e.key === 'ArrowDown') {
          if (this.historyIdx > 0) {
            this.historyIdx--;
            inputEl.value = this.history[this.history.length - 1 - this.historyIdx];
          } else if (this.historyIdx === 0) {
            this.historyIdx = -1;
            inputEl.value = '';
          }
        } else if (e.key === 'Escape') {
          inputEl.value = '';
          this.historyIdx = -1;
        }
      });
    }

    initShortcuts() {
      window.addEventListener('keydown', e => {
        // Ctrl+K or Cmd+K to focus AMEXO
        if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
          e.preventDefault();
          const modalDrawer = document.getElementById('amexo-modal-drawer');
          const isDrawerOpen = modalDrawer && modalDrawer.classList.contains('active');
          const input = isDrawerOpen
            ? document.getElementById('modal-chat-input')
            : document.getElementById('inline-chat-input');
          if (input) {
            input.focus();
            if (this.visualCore) this.visualCore.setState('LISTENING');
          }
        }
      });
    }

    initQuickChips() {
      document.querySelectorAll('.tac-prompt-btn, .amexo-quick-chip').forEach(btn => {
        btn.addEventListener('click', () => {
          const q = btn.getAttribute('data-query') || btn.textContent.trim();
          const inModal = btn.closest('#amexo-modal-drawer') !== null;
          const input = inModal
            ? document.getElementById('modal-chat-input')
            : document.getElementById('inline-chat-input');
          const log = inModal
            ? document.getElementById('modal-chat-log')
            : document.getElementById('inline-chat-log');
          if (input && log) {
            input.value = q;
            this.submitQuery(input, log);
          }
        });
      });
    }

    async submitQuery(inputEl, logEl) {
      const val = inputEl.value.trim();
      if (!val) return;
      inputEl.value = '';
      this.history.push(val);
      this.historyIdx = -1;

      // 1. Render user message
      const userBubble = document.createElement('div');
      userBubble.className = 'chat-bubble user';
      userBubble.innerHTML = `<div class="b-hdr">USER:// QUERY_TRANSMISSION</div><div>${sanitizeHTML(val)}</div>`;
      logEl.appendChild(userBubble);
      logEl.scrollTop = logEl.scrollHeight;

      // 2. Set visual core & status indicator to PROCESSING
      if (this.visualCore) this.visualCore.setState('PROCESSING');
      const stateIndicator = document.getElementById('amexo-state-indicator');
      if (stateIndicator) stateIndicator.textContent = '● PROCESSING...';

      // 3. Process via Engine
      setTimeout(async () => {
        const response = this.engine.processQuery(val);

        // Render Tool Badge if applicable
        if (response && response.tool && response.tool !== 'none') {
          const toolPill = document.createElement('div');
          toolPill.className = 'tool-execution-pill';
          toolPill.textContent = `TOOL: [${response.tool}] // EXECUTED → ${response.result || 'OK'}`;
          logEl.appendChild(toolPill);
        }

        // Render AMEXO response bubble
        const botBubble = document.createElement('div');
        botBubble.className = 'chat-bubble assistant';
        botBubble.innerHTML = `<div class="b-hdr">AMEXO:// INTELLIGENCE_CORE</div><div class="content-stream"></div>`;
        logEl.appendChild(botBubble);
        const textTarget = botBubble.querySelector('.content-stream');

        if (this.visualCore) this.visualCore.setState('RESPONDING');

        const formattedHTML = renderFormattedResponse(response ? response.reply : 'SYSTEM NOMINAL.');

        typewriteMessage(textTarget, formattedHTML, () => {
          if (this.visualCore) this.visualCore.setState('IDLE');
          if (stateIndicator) stateIndicator.textContent = '● NOMINAL';

          // If there are related questions, append interactive chips
          if (response && response.relatedQuestions && response.relatedQuestions.length > 0) {
            this.renderRelatedChips(response.relatedQuestions, logEl);
          }
        });

        logEl.scrollTop = logEl.scrollHeight;
      }, 120);
    }

    renderRelatedChips(relatedIds, logEl) {
      const chipContainer = document.createElement('div');
      chipContainer.className = 'amexo-related-container';
      chipContainer.innerHTML = '<span class="related-label">> RELATED TELEMETRY:</span>';

      const kb = root.AMEXO_KNOWLEDGE || [];
      const inModal = logEl && logEl.id === 'modal-chat-log';
      const input = inModal
        ? document.getElementById('modal-chat-input')
        : document.getElementById('inline-chat-input');

      relatedIds.slice(0, 3).forEach(id => {
        const item = kb.find(q => q.id === id);
        if (item) {
          const chip = document.createElement('button');
          chip.type = 'button';
          chip.className = 'amexo-related-chip';
          chip.textContent = item.question;
          chip.addEventListener('click', () => {
            if (input) {
              input.value = item.question;
              this.submitQuery(input, logEl);
            }
          });
          chipContainer.appendChild(chip);
        }
      });

      logEl.appendChild(chipContainer);
      logEl.scrollTop = logEl.scrollHeight;
    }
  }

  // Expose and auto-initialize once DOM is ready
  root.AmexoVisualCore = AmexoVisualCore;
  root.AmexoUIController = AmexoUIController;

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        if (!root.amexoUI) root.amexoUI = new AmexoUIController();
      });
    } else {
      if (!root.amexoUI) root.amexoUI = new AmexoUIController();
    }
  }

})(typeof window !== 'undefined' ? window : this);
