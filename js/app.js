/**
 * TiredAF v2 - Single Calculator App
 * Clean, focused, fun
 */

const App = {
  interruptions: 0,
  bonusTime: 30,
  bonusEnergy: 'ok',

  init() {
    this.setupTimeInput();
    this.setupPillButtons();
    this.setupShareButton();
    this.setupBonusTime();

    // Initial calculations
    this.calculate();
    this.calculateBonus();
    this.showRandomFact();
  },

  setupTimeInput() {
    const input = document.getElementById('wake-time');
    input.addEventListener('change', () => this.calculate());
    input.addEventListener('input', () => this.calculate());
  },

  setupPillButtons() {
    // Only target interruption pills
    const pills = document.querySelectorAll('#interruption-pills .pill');
    pills.forEach(pill => {
      pill.addEventListener('click', () => {
        // Update active state within this group
        pills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');

        // Update interruptions
        this.interruptions = parseInt(pill.dataset.value);
        this.calculate();
        this.showRandomFact();
      });
    });
  },

  setupShareButton() {
    document.getElementById('share-btn').addEventListener('click', () => {
      this.share();
    });
  },

  // ==================== //
  // Bonus Time Methods   //
  // ==================== //

  setupBonusTime() {
    // Time pills
    const timePills = document.querySelectorAll('#time-pills .pill');
    timePills.forEach(pill => {
      pill.addEventListener('click', () => {
        timePills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        this.bonusTime = parseInt(pill.dataset.value);
        this.calculateBonus();
      });
    });

    // Energy pills
    const energyPills = document.querySelectorAll('#energy-pills .pill');
    energyPills.forEach(pill => {
      pill.addEventListener('click', () => {
        energyPills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        this.bonusEnergy = pill.dataset.value;
        this.calculateBonus();
      });
    });

    // Share bonus button
    document.getElementById('share-bonus-btn').addEventListener('click', () => {
      this.shareBonus();
    });
  },

  calculateBonus() {
    const suggestions = Productivity.getSuggestions(this.bonusTime, this.bonusEnergy);
    const probablyDo = Productivity.getProbablyDo(this.bonusTime);
    const persona = Productivity.getPersona(this.bonusTime, this.bonusEnergy);

    const container = document.getElementById('bonus-results');
    container.innerHTML = `
      <div class="could-do-section">
        <div class="bonus-section-header">What you could do:</div>
        <div class="suggestion-list">
          ${suggestions.map(s => `<div class="suggestion-item">${s}</div>`).join('')}
        </div>
      </div>
      <div class="probably-do-section">
        <div class="bonus-section-header">What you'll probably do:</div>
        <div class="probably-text">${probablyDo}</div>
      </div>
      <div class="verdict-section">
        <div class="verdict-title">${persona.title}</div>
        <div class="verdict-subtitle">${persona.subtitle}</div>
      </div>
    `;

    // Store for sharing
    this.lastBonusResult = {
      time: this.bonusTime,
      energy: this.bonusEnergy,
      suggestions,
      probablyDo,
      persona
    };
  },

  async shareBonus() {
    if (!this.lastBonusResult) return;

    const { time, energy, persona, probablyDo } = this.lastBonusResult;
    const energyLabel = Productivity.getEnergyLabel(energy);

    const text = `My Bonus Time Reality:\n${time} min + ${energyLabel} energy = "${persona.title}"\n\n${persona.subtitle}\n\nWhat I'll probably do: ${probablyDo}\n\nCheck yours: `;

    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'TiredAF - My Bonus Time Reality',
          text: text + url
        });
        return;
      } catch (e) {
        // User cancelled
      }
    }

    // Fallback to clipboard
    try {
      await navigator.clipboard.writeText(text + url);
      alert('Copied to clipboard!');
    } catch (e) {
      prompt('Copy this:', text + url);
    }
  },

  calculate() {
    const wakeTime = document.getElementById('wake-time').value;
    const bedtimes = Calculator.getOptimalBedtimes(wakeTime);

    // Calculate interruption penalty
    const INTERRUPTION_MINUTES = 20;
    const totalPenalty = this.interruptions * INTERRUPTION_MINUTES;

    const container = document.getElementById('bedtime-options');
    container.innerHTML = bedtimes.map(bt => {
      // Calculate adjusted hours
      const adjustedMinutes = (bt.hours * 60) - totalPenalty;
      const adjustedHours = Math.max(0, adjustedMinutes / 60);

      return `
        <div class="bedtime-option ${bt.recommended ? 'recommended' : ''}">
          <div>
            <span class="bedtime-time">${bt.time}</span>
            ${bt.recommended ? '<span class="bedtime-badge">IDEAL</span>' : ''}
          </div>
          <div class="bedtime-info">
            <div class="bedtime-cycles">${bt.cycles} cycles (${bt.hours}h)</div>
            ${this.interruptions > 0 ? `<div class="bedtime-adjusted">→ ~${adjustedHours.toFixed(1)}h actual</div>` : ''}
          </div>
        </div>
      `;
    }).join('');

    // Update reality check
    const recommended = bedtimes.find(b => b.recommended) || bedtimes[0];
    const bestAdjusted = ((recommended.hours * 60) - totalPenalty) / 60;

    const realityEl = document.getElementById('reality-check');
    if (this.interruptions > 0) {
      realityEl.style.display = 'flex';
      document.getElementById('reality-value').textContent =
        `~${bestAdjusted.toFixed(1)}h actual rest`;
    } else {
      realityEl.style.display = 'none';
    }

    // Update persona based on expected sleep
    this.updatePersona(bestAdjusted);

    // Store for sharing
    this.lastResult = {
      wakeTime,
      bedtime: recommended.time,
      idealHours: recommended.hours,
      actualHours: bestAdjusted,
      interruptions: this.interruptions
    };
  },

  showRandomFact() {
    const fact = Humor.getRandomFunFact();
    document.getElementById('fun-fact-text').textContent = fact;
  },

  updatePersona(hours) {
    const personaEl = document.getElementById('persona');
    let persona;

    if (hours >= 8) persona = "Well-Rested Unicorn";
    else if (hours >= 7) persona = "Functional Adult";
    else if (hours >= 6) persona = "Caffeinated Survivor";
    else if (hours >= 5) persona = "Sleep-Deprived Hero";
    else if (hours >= 4) persona = "Functional Disaster";
    else persona = "Walking Zombie";

    personaEl.textContent = `Your title: ${persona}`;
  },

  async share() {
    if (!this.lastResult) return;

    const { wakeTime, bedtime, idealHours, actualHours, interruptions } = this.lastResult;

    let text;
    if (interruptions > 0) {
      text = `Waking at ${wakeTime}? Go to bed at ${bedtime}.\n${interruptions} wake-ups = ~${actualHours.toFixed(1)}h actual sleep.\n\nCalculate yours: `;
    } else {
      text = `Waking at ${wakeTime}? Go to bed at ${bedtime} for ${idealHours}h of sleep.\n\nCalculate yours: `;
    }

    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'TiredAF - My Bedtime',
          text: text + url
        });
        return;
      } catch (e) {
        // User cancelled
      }
    }

    // Fallback to clipboard
    try {
      await navigator.clipboard.writeText(text + url);
      alert('Copied to clipboard!');
    } catch (e) {
      prompt('Copy this:', text + url);
    }
  }
};

// Initialize
document.addEventListener('DOMContentLoaded', () => App.init());
