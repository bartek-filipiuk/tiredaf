/**
 * TiredAF - Productivity Module
 * Bonus Time suggestions, personas, and sarcastic predictions
 */

const Productivity = {
  // Suggestions organized by time -> energy -> array
  suggestions: {
    15: {
      zombie: [
        "Stretch for 10 minutes",
        "Make your bed (small wins count)",
        "Drink water mindfully",
        "Listen to a podcast episode"
      ],
      low: [
        "Clear 5 emails from inbox",
        "Quick tidy one small area",
        "5-minute breathing exercise",
        "Review your todo list"
      ],
      ok: [
        "Speed read 10 pages",
        "Quick bodyweight workout",
        "Respond to pending messages",
        "Write a journal entry"
      ],
      high: [
        "15-minute HIIT session",
        "Write 200 words on your project",
        "Flashcard/learning review",
        "Quick code review or task"
      ]
    },
    30: {
      zombie: [
        "Light yoga session",
        "Organize one drawer or shelf",
        "Meal plan for the week",
        "Audiobook chapter"
      ],
      low: [
        "Walk around the block",
        "Read 1 chapter of your book",
        "Batch process emails",
        "Sketch some ideas"
      ],
      ok: [
        "Full workout session",
        "Write a blog draft or outline",
        "Complete an online lesson",
        "Meal prep basics"
      ],
      high: [
        "Intense workout",
        "Deep work sprint on project",
        "Learn something completely new",
        "Make progress on side hustle"
      ]
    },
    45: {
      zombie: [
        "Gentle walk with podcast",
        "It's okay to just rest",
        "Long shower or bath",
        "Light cleaning around house"
      ],
      low: [
        "Read multiple chapters",
        "Proper house cleaning",
        "Cook a real meal",
        "Complete online course module"
      ],
      ok: [
        "Serious gym session",
        "Significant project progress",
        "Deep learning session",
        "Creative time (art, music, writing)"
      ],
      high: [
        "Major workout session",
        "Flow state deep work",
        "Skill practice (instrument, language)",
        "Big creative output"
      ]
    },
    60: {
      zombie: [
        "Permission to nap granted",
        "Self-care hour (guilt-free)",
        "Slow morning routine",
        "Gentle productivity only"
      ],
      low: [
        "Finish several book chapters",
        "Deep clean one room",
        "Batch cook meals for week",
        "Complete course section"
      ],
      ok: [
        "Full training session",
        "Major project milestone",
        "Intense learning session",
        "Creative project work"
      ],
      high: [
        "Beast mode workout",
        "Serious deep work session",
        "Master a new skill chunk",
        "Ship something meaningful"
      ]
    }
  },

  // Sarcastic predictions pool
  probablyDo: [
    "Scroll TikTok for {time} minutes then feel guilty about it",
    "Open Instagram 'just to check' and emerge confused about time",
    "Tell yourself 'I'll start in 5 minutes' until the time is gone",
    "Stare at your phone deciding what to do until it's too late",
    "Start 3 things, finish none, feel worse than before",
    "Watch one YouTube video that leads to 7 more",
    "Lie down 'just for a second' and question existence",
    "Refresh email repeatedly despite nothing important happening",
    "Reorganize your apps instead of actually using them",
    "Research productivity tips instead of being productive",
    "Check notifications that don't exist yet",
    "Scroll Reddit 'for just a minute' (spoiler: it's never a minute)",
    "Open Netflix to 'see what's new' and lose track of time",
    "Reply to texts from 3 days ago, get distracted, reply to none",
    "Clean something that doesn't need cleaning to feel productive"
  ],

  // Personas based on time + energy combination
  personas: {
    "15_zombie": {
      title: "Realistic Rester",
      subtitle: "15 min at zombie energy? At least you showed up."
    },
    "15_low": {
      title: "Micro-Tasker",
      subtitle: "Small wins still count. Seriously."
    },
    "15_ok": {
      title: "Quick Win Chaser",
      subtitle: "15 focused minutes can change your day."
    },
    "15_high": {
      title: "Sprint Champion",
      subtitle: "High energy, short burst. Respect."
    },
    "30_zombie": {
      title: "Gentle Optimist",
      subtitle: "30 min while exhausted? That's actually brave."
    },
    "30_low": {
      title: "Steady Eddie",
      subtitle: "Slow and steady, you know the rest."
    },
    "30_ok": {
      title: "Focused Fighter",
      subtitle: "30 solid minutes. Not bad at all."
    },
    "30_high": {
      title: "Productivity Machine",
      subtitle: "You're either a legend or lying about that energy level."
    },
    "45_zombie": {
      title: "Self-Care Star",
      subtitle: "45 min to rest is also productive. Trust."
    },
    "45_low": {
      title: "Balanced Builder",
      subtitle: "Building something bit by bit. Smart."
    },
    "45_ok": {
      title: "Deep Diver",
      subtitle: "45 min is real work territory. Nice."
    },
    "45_high": {
      title: "Flow State Master",
      subtitle: "45 min of flow? *Chef's kiss*"
    },
    "60_zombie": {
      title: "Rest Revolutionary",
      subtitle: "An hour of rest IS the productivity."
    },
    "60_low": {
      title: "Slow & Steady",
      subtitle: "A full hour, even slowly, adds up."
    },
    "60_ok": {
      title: "Hour of Power",
      subtitle: "60 min of real work. You're doing it."
    },
    "60_high": {
      title: "Unstoppable Force",
      subtitle: "1 hour + high energy? Who hurt you?"
    }
  },

  /**
   * Get suggestions for time + energy combo
   */
  getSuggestions(time, energy) {
    return this.suggestions[time]?.[energy] || this.suggestions[30].ok;
  },

  /**
   * Get random sarcastic prediction
   */
  getProbablyDo(time) {
    const template = this.probablyDo[Math.floor(Math.random() * this.probablyDo.length)];
    const actualTime = time - Math.floor(Math.random() * 5) - 2;
    return template.replace('{time}', Math.max(actualTime, time - 5));
  },

  /**
   * Get persona for time + energy combo
   */
  getPersona(time, energy) {
    const key = `${time}_${energy}`;
    return this.personas[key] || {
      title: "Time Optimist",
      subtitle: "You've got this. Probably."
    };
  },

  /**
   * Get energy label for display
   */
  getEnergyLabel(energy) {
    const labels = {
      zombie: "Zombie",
      low: "Low",
      ok: "Okay",
      high: "High"
    };
    return labels[energy] || "Okay";
  }
};

// Make available globally
window.Productivity = Productivity;
