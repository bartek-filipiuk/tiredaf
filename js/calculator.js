/**
 * TiredAF - Calculator Module
 * Sleep cycle math and algorithms
 */

const Calculator = {
  // Constants
  CYCLE_MINUTES: 90,        // One sleep cycle
  FALL_ASLEEP_MINUTES: 15,  // Average time to fall asleep
  INTERRUPTION_PENALTY: 20, // Minutes lost per interruption (partial cycle reset)

  /**
   * Calculate optimal bedtimes for a given wake time
   * Returns times for 6, 5, 4, and 3 sleep cycles
   */
  getOptimalBedtimes(wakeTime) {
    const wake = this.parseTime(wakeTime);
    const results = [];

    for (let cycles = 6; cycles >= 3; cycles--) {
      const sleepMinutes = (cycles * this.CYCLE_MINUTES) + this.FALL_ASLEEP_MINUTES;
      const bedtime = new Date(wake.getTime() - sleepMinutes * 60000);

      results.push({
        time: this.formatTime(bedtime),
        cycles: cycles,
        hours: cycles * 1.5,
        recommended: cycles === 5 || cycles === 6
      });
    }

    return results;
  },

  /**
   * Calculate optimal wake times if going to bed now
   */
  getOptimalWakeTimes() {
    const now = new Date();
    const bedtime = new Date(now.getTime() + this.FALL_ASLEEP_MINUTES * 60000);
    const results = [];

    for (let cycles = 3; cycles <= 6; cycles++) {
      const sleepMinutes = cycles * this.CYCLE_MINUTES;
      const wakeTime = new Date(bedtime.getTime() + sleepMinutes * 60000);

      results.push({
        time: this.formatTime(wakeTime),
        cycles: cycles,
        hours: cycles * 1.5,
        recommended: cycles === 5 || cycles === 6
      });
    }

    return results;
  },

  /**
   * Calculate sleep debt from history
   */
  calculateDebt(history, optimalHours = 8) {
    let totalDebt = 0;

    history.forEach(day => {
      if (day.hours !== null && day.hours !== undefined) {
        const dailyDebt = optimalHours - day.hours;
        totalDebt += dailyDebt;
      }
    });

    return Math.max(0, totalDebt); // Don't show negative debt (sleep surplus)
  },

  /**
   * Calculate realistic sleep scenario with constraints
   */
  calculateRealistic(hardWake, earliestBed, interruptions) {
    const wake = this.parseTime(hardWake);
    const bed = this.parseTime(earliestBed);

    // Calculate available sleep window
    let availableMinutes = (wake - bed) / 60000;
    if (availableMinutes < 0) {
      availableMinutes += 24 * 60; // Next day wake time
    }

    // Subtract fall asleep time
    const actualSleepMinutes = availableMinutes - this.FALL_ASLEEP_MINUTES;

    // Best case: full cycles possible
    const bestCycles = Math.floor(actualSleepMinutes / this.CYCLE_MINUTES);
    const bestHours = bestCycles * 1.5;

    // Reality: account for interruptions
    const interruptionLoss = interruptions * this.INTERRUPTION_PENALTY;
    const realitySleepMinutes = actualSleepMinutes - interruptionLoss;
    const realityCycles = Math.floor(realitySleepMinutes / this.CYCLE_MINUTES);
    const realityHours = (realitySleepMinutes / 60).toFixed(1);

    // Calculate optimal bedtime (working backwards from cycles)
    const optimalBedMinutes = (bestCycles * this.CYCLE_MINUTES) + this.FALL_ASLEEP_MINUTES;
    const optimalBed = new Date(wake.getTime() - optimalBedMinutes * 60000);

    return {
      bestCase: {
        cycles: bestCycles,
        hours: bestHours,
        optimalBedtime: this.formatTime(optimalBed)
      },
      reality: {
        cycles: realityCycles,
        hours: realityHours,
        effectiveHours: (realityCycles * 1.5).toFixed(1)
      },
      analysis: this.getRealisticAnalysis(bestCycles, realityCycles, interruptions)
    };
  },

  /**
   * Get analysis text for realistic mode
   */
  getRealisticAnalysis(bestCycles, realityCycles, interruptions) {
    const lostCycles = bestCycles - realityCycles;

    if (interruptions === 0) {
      if (bestCycles >= 5) {
        return "No interruptions? You're living the dream. Literally.";
      }
      return "Tight window, but doable. Every minute counts.";
    }

    if (lostCycles === 0) {
      return "Interruptions won't cost you full cycles. Small victories!";
    }

    if (lostCycles === 1) {
      return `Those ${interruptions} wake-up(s) cost you about a cycle. Consider a power nap.`;
    }

    return `Losing ${lostCycles} cycles to interruptions. This is why coffee exists.`;
  },

  /**
   * Calculate power nap windows for today
   */
  getPowerNapWindows() {
    const now = new Date();
    const naps = [];

    // Ideal nap times: early afternoon (1-3 PM)
    const idealStart = 13; // 1 PM
    const idealEnd = 15;   // 3 PM

    const currentHour = now.getHours();

    // If it's before ideal nap time, show windows
    if (currentHour < idealEnd) {
      const napTypes = [
        { minutes: 10, name: "Micro nap", benefit: "Quick alertness boost" },
        { minutes: 20, name: "Power nap", benefit: "Ideal for energy without grogginess" },
        { minutes: 90, name: "Full cycle", benefit: "Complete restoration, if you have time" }
      ];

      napTypes.forEach(nap => {
        const startTime = new Date(now);
        if (currentHour < idealStart) {
          startTime.setHours(idealStart, 0, 0, 0);
        }

        naps.push({
          type: nap.name,
          duration: nap.minutes,
          benefit: nap.benefit,
          suggestedStart: this.formatTime(startTime)
        });
      });
    }

    return naps;
  },

  /**
   * Calculate caffeine cutoff time for a given bedtime
   */
  getCaffeineCutoff(bedtime) {
    const bed = this.parseTime(bedtime);
    // Caffeine has ~6 hour half-life, stop 6-8 hours before bed
    const cutoff = new Date(bed.getTime() - 7 * 60 * 60000);
    return this.formatTime(cutoff);
  },

  /**
   * Parse time string (HH:MM) to Date object
   */
  parseTime(timeStr) {
    const [hours, minutes] = timeStr.split(':').map(Number);
    const date = new Date();
    date.setHours(hours, minutes, 0, 0);
    return date;
  },

  /**
   * Format Date to time string (HH:MM AM/PM)
   */
  formatTime(date) {
    let hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    return `${hours}:${minutes} ${ampm}`;
  },

  /**
   * Format hours to readable string
   */
  formatHours(hours) {
    const h = Math.floor(hours);
    const m = Math.round((hours - h) * 60);
    if (m === 0) return `${h}h`;
    return `${h}h ${m}m`;
  },

  /**
   * Get recovery days needed for sleep debt
   */
  getRecoveryPlan(debtHours, maxExtraPerNight = 1.5) {
    if (debtHours <= 0) return { days: 0, extraPerNight: 0 };

    const days = Math.ceil(debtHours / maxExtraPerNight);
    const extraPerNight = (debtHours / days).toFixed(1);

    return {
      days: days,
      extraPerNight: extraPerNight,
      message: `Add ${extraPerNight} hours/night for ${days} nights to recover.`
    };
  }
};

// Make available globally
window.Calculator = Calculator;
