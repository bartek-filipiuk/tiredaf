/**
 * TiredAF - Share Card Generator
 * Creates canvas-based shareable images
 */

const ShareCard = {
  // Canvas dimensions (OG image standard)
  WIDTH: 1200,
  HEIGHT: 630,

  // Colors
  COLORS: {
    bg: '#0f0f1a',
    bgGradient: '#1a1a2e',
    accent: '#7c3aed',
    accentLight: '#a78bfa',
    text: '#eaeaea',
    textMuted: '#a0a0b0',
    success: '#10b981',
    warning: '#f59e0b'
  },

  /**
   * Get canvas and context
   */
  getCanvas() {
    const canvas = document.getElementById('share-canvas');
    if (!canvas) {
      console.error('Share canvas not found');
      return null;
    }
    canvas.width = this.WIDTH;
    canvas.height = this.HEIGHT;
    return canvas;
  },

  /**
   * Draw base card background
   */
  drawBackground(ctx) {
    // Gradient background
    const gradient = ctx.createLinearGradient(0, 0, this.WIDTH, this.HEIGHT);
    gradient.addColorStop(0, this.COLORS.bg);
    gradient.addColorStop(1, this.COLORS.bgGradient);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, this.WIDTH, this.HEIGHT);

    // Accent glow in corner
    const glowGradient = ctx.createRadialGradient(
      this.WIDTH - 200, 100, 0,
      this.WIDTH - 200, 100, 400
    );
    glowGradient.addColorStop(0, 'rgba(124, 58, 237, 0.3)');
    glowGradient.addColorStop(1, 'rgba(124, 58, 237, 0)');
    ctx.fillStyle = glowGradient;
    ctx.fillRect(0, 0, this.WIDTH, this.HEIGHT);
  },

  /**
   * Draw header with logo
   */
  drawHeader(ctx) {
    // Logo
    ctx.font = 'bold 48px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = this.COLORS.text;
    ctx.fillText('Tired', 60, 80);

    ctx.fillStyle = this.COLORS.accent;
    const tiredWidth = ctx.measureText('Tired').width;
    ctx.fillText('AF', 60 + tiredWidth, 80);

    // Divider line
    ctx.strokeStyle = this.COLORS.accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(60, 110);
    ctx.lineTo(this.WIDTH - 60, 110);
    ctx.stroke();
  },

  /**
   * Draw footer
   */
  drawFooter(ctx) {
    // Divider
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(60, this.HEIGHT - 80);
    ctx.lineTo(this.WIDTH - 60, this.HEIGHT - 80);
    ctx.stroke();

    // URL
    ctx.font = '24px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = this.COLORS.textMuted;
    ctx.fillText('tiredaf.com', 60, this.HEIGHT - 40);
  },

  /**
   * Generate Reality Check share card
   */
  async generateReality(data) {
    const canvas = this.getCanvas();
    if (!canvas) return null;

    const ctx = canvas.getContext('2d');

    // Draw base
    this.drawBackground(ctx);
    this.drawHeader(ctx);
    this.drawFooter(ctx);

    // Title
    ctx.font = 'bold 36px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = this.COLORS.accentLight;
    ctx.fillText('MY SLEEP REALITY', 60, 180);

    // Main stat - Reality hours
    ctx.font = 'bold 180px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = this.COLORS.warning;
    ctx.fillText(`${data.reality}h`, 60, 380);

    // Verdict
    ctx.font = 'bold 48px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = this.COLORS.accentLight;
    ctx.fillText(`"${data.verdict}"`, 60, 460);

    // Stats row
    ctx.font = '28px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = this.COLORS.textMuted;
    ctx.fillText(`Best case: ${data.bestCase}h  |  Wake-ups: ${data.interruptions}  |  Cycles: ${data.cycles}`, 60, 530);

    return new Promise(resolve => {
      canvas.toBlob(resolve, 'image/png');
    });
  },

  /**
   * Generate Sleep Debt share card
   */
  async generateDebt(data) {
    const canvas = this.getCanvas();
    if (!canvas) return null;

    const ctx = canvas.getContext('2d');

    // Draw base
    this.drawBackground(ctx);
    this.drawHeader(ctx);
    this.drawFooter(ctx);

    // Title
    ctx.font = 'bold 36px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = this.COLORS.accentLight;
    ctx.fillText('MY SLEEP DEBT', 60, 180);

    // Main stat - Debt hours
    const debtColor = data.debt <= 2 ? this.COLORS.success :
                      data.debt <= 4 ? this.COLORS.warning : '#ef4444';
    ctx.font = 'bold 180px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = debtColor;
    ctx.fillText(`${data.debt.toFixed(1)}h`, 60, 380);

    // Label
    ctx.font = '32px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = this.COLORS.textMuted;
    ctx.fillText('hours of sleep debt', 60, 430);

    // Verdict
    ctx.font = 'italic 36px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = this.COLORS.text;
    ctx.fillText(`"${data.verdict}"`, 60, 510);

    // Hours slept
    ctx.font = '28px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = this.COLORS.textMuted;
    ctx.fillText(`Last night: ${data.hours}h`, 60, 560);

    return new Promise(resolve => {
      canvas.toBlob(resolve, 'image/png');
    });
  },

  /**
   * Generate Challenge completion share card
   */
  async generateChallenge(data) {
    const canvas = this.getCanvas();
    if (!canvas) return null;

    const ctx = canvas.getContext('2d');

    // Draw base
    this.drawBackground(ctx);
    this.drawHeader(ctx);
    this.drawFooter(ctx);

    // Title
    ctx.font = 'bold 36px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = this.COLORS.accentLight;
    ctx.fillText('CHALLENGE COMPLETED', 60, 180);

    // Challenge name
    ctx.font = 'bold 56px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = this.COLORS.text;
    ctx.fillText(data.title, 60, 260);

    // Streak
    ctx.font = 'bold 120px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = this.COLORS.accent;
    ctx.fillText(`${data.streak}`, 60, 420);

    ctx.font = '36px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = this.COLORS.textMuted;
    ctx.fillText('day streak', 60, 470);

    // Result snippet (truncated)
    const resultSnippet = data.result.length > 80
      ? data.result.substring(0, 80) + '...'
      : data.result;
    ctx.font = '28px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = this.COLORS.text;
    this.wrapText(ctx, resultSnippet, 60, 540, this.WIDTH - 120, 36);

    return new Promise(resolve => {
      canvas.toBlob(resolve, 'image/png');
    });
  },

  /**
   * Generate Bonus Time share card
   */
  async generateBonus(data) {
    const canvas = this.getCanvas();
    if (!canvas) return null;

    const ctx = canvas.getContext('2d');

    // Draw base
    this.drawBackground(ctx);
    this.drawHeader(ctx);
    this.drawFooter(ctx);

    // Title
    ctx.font = 'bold 36px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = this.COLORS.accentLight;
    ctx.fillText('MY BONUS TIME REALITY', 60, 180);

    // Time + Energy subtitle
    ctx.font = '28px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = this.COLORS.textMuted;
    ctx.fillText(`${data.time} minutes  •  ${data.energyLabel} energy`, 60, 230);

    // Main persona title - BIG
    ctx.font = 'bold 72px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = this.COLORS.accent;
    ctx.fillText(`"${data.persona.title}"`, 60, 340);

    // Persona subtitle
    ctx.font = 'italic 32px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = this.COLORS.text;
    ctx.fillText(data.persona.subtitle, 60, 400);

    // Could do (green)
    ctx.font = 'bold 24px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = this.COLORS.success;
    ctx.fillText('What I could do:', 60, 470);

    ctx.font = '24px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = this.COLORS.text;
    const couldDoText = data.suggestions.slice(0, 2).join('  •  ');
    ctx.fillText(couldDoText, 60, 510);

    // Probably do (orange/warning)
    ctx.font = 'bold 24px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = this.COLORS.warning;
    ctx.fillText('What I\'ll probably do:', 60, 560);

    ctx.font = 'italic 22px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = this.COLORS.textMuted;
    const probablyText = data.probablyDo.length > 70
      ? data.probablyDo.substring(0, 70) + '...'
      : data.probablyDo;
    ctx.fillText(probablyText, 60, 595);

    return new Promise(resolve => {
      canvas.toBlob(resolve, 'image/png');
    });
  },

  /**
   * Helper: Wrap text to multiple lines
   */
  wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(' ');
    let line = '';

    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = ctx.measureText(testLine);
      const testWidth = metrics.width;

      if (testWidth > maxWidth && n > 0) {
        ctx.fillText(line, x, y);
        line = words[n] + ' ';
        y += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, x, y);
  }
};

// Make available globally
window.ShareCard = ShareCard;
