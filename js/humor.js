/**
 * TiredAF - Humor Module
 * 80+ sarcastic sleep facts
 */

const Humor = {
  funFacts: [
    // === PARENTING REALITY (20) ===
    "8 hours of sleep? That's adorable. — Every parent ever",
    "Sleep when the baby sleeps. Also do laundry when the baby does laundry.",
    "The bags under my eyes are designer. Very expensive to maintain.",
    "I don't need an alarm clock. I have children.",
    "Parenting pro tip: Coffee counts as a sleep cycle, right?",
    "My kids are the reason I can't have nice things. Like sleep.",
    "Remember when 'sleeping in' meant past 10am? Neither do I.",
    "I'm not tired, I'm just pre-coffee.",
    "Having kids is like having a tiny drunk person yelling at you at 3am.",
    "My favorite childhood memory is not paying bills and sleeping whenever I wanted.",
    "I used to sleep like a baby. Now I have one.",
    "The only thing getting 8 hours of sleep at my house is my cat.",
    "Parenthood: where 'sleeping through the night' is a competitive sport.",
    "I'm not a morning person. I'm barely an afternoon person.",
    "My toddler has successfully trained me to wake up at 5:47am every day.",
    "Dark circles aren't just a look, they're a lifestyle.",
    "Sleep is for people without children.",
    "I've been tired since 2019. The child was born in 2020.",
    "Nothing prepares you for the 5am negotiations with a 3-year-old.",
    "My sleep schedule is now controlled by someone who can't even spell 'schedule'.",

    // === WORK/HUSTLE CULTURE (20) ===
    "I'll sleep when I'm dead. At this rate, that's Tuesday.",
    "Rise and grind? I barely rise and whine.",
    "My sleep schedule is sponsored by anxiety.",
    "Who needs sleep when you have deadlines and poor life choices?",
    "Sleep is just a free trial of death that I keep renewing.",
    "I'm not a workaholic. I just have bills and insomnia.",
    "My bed and I have a special relationship. We're perfect for each other. But my alarm clock keeps getting in the way.",
    "I need a 6-month vacation twice a year.",
    "The early bird gets the worm, but the night owl gets to binge Netflix.",
    "Sleep is for closers. I'm still on cold leads.",
    "My work-life balance is more like work-work-coffee-work.",
    "LinkedIn: Hustle harder! Me at 3am: Why won't my brain shut up?",
    "I run on coffee, sarcasm, and denial about my sleep debt.",
    "Productivity hack: Accept that you'll be tired no matter what.",
    "My resume says 'detail-oriented' but my sleep schedule says otherwise.",
    "I've mastered the art of looking awake in meetings.",
    "The grind never stops. Neither does my exhaustion.",
    "Who decided work should start before noon?",
    "I have two moods: Tired and extra tired.",
    "Sleep is just time traveling to breakfast.",

    // === SCIENCE-ISH SARCASM (20) ===
    "Fun fact: Your body repairs itself during sleep. Mine files complaints.",
    "REM sleep is when you dream. I dream about sleeping more.",
    "Sleep cycles are 90 minutes. Netflix cycles are 3 episodes.",
    "Scientists say you need 8 hours of sleep. Scientists clearly don't have responsibilities.",
    "Your brain removes toxins during sleep. Mine just replays embarrassing moments.",
    "Melatonin is nature's way of saying 'please just go to bed.'",
    "Sleep deprivation is clinically proven to make everything worse.",
    "The ideal room temperature for sleep is 65-68°F. The ideal life situation is fictional.",
    "Naps are scientifically proven to improve mood. So is quitting your job.",
    "Your circadian rhythm is basically your body's way of gaslighting you.",
    "Studies show screens before bed are bad. Studies also show I don't care at 11pm.",
    "The sleep stages are: awake, barely awake, thinking about being awake, and briefly unconscious.",
    "Experts recommend a consistent sleep schedule. My schedule is consistently inconsistent.",
    "Sleep debt is real and my credit score is terrible.",
    "Your body produces growth hormone during sleep. Mine produces anxiety.",
    "Deep sleep is when your brain consolidates memories. Or fever dreams. Same thing.",
    "The hypothalamus controls sleep. The smartphone controls the hypothalamus.",
    "Blue light affects melatonin production. So does having a toddler.",
    "Caffeine has a half-life of 5 hours. My regret has no half-life.",
    "Sleep architecture is the pattern of your sleep cycles. Mine is abstract art.",

    // === RELATABLE CHAOS (20) ===
    "I'm not a morning person or a night person. I'm barely a person.",
    "My circadian rhythm has left the chat.",
    "Coffee: because adulting is hard and sleep is a myth.",
    "I finally got 8 hours of sleep. It took me 3 days, but I did it.",
    "My bed: 'Come back.' My responsibilities: 'We need to talk.'",
    "Sleep is my favorite. Especially when I can't have it.",
    "I'm at that age where my back goes out more than I do.",
    "The only thing I'm committed to is being tired.",
    "I don't have insomnia. I have a phone and no self-control.",
    "My pillow and I have better chemistry than my dating life.",
    "Why is it called beauty sleep when you wake up looking like a creature?",
    "Sleep: the one thing I'm good at that I can't do enough of.",
    "My sleep schedule is like my diet. I'll start fixing it on Monday.",
    "I've been trying to go to sleep earlier. I've been trying since 2015.",
    "The snooze button is my spirit animal.",
    "Nothing is impossible. Except getting me out of bed before 8am.",
    "I speak fluent sarcasm and yawn.",
    "Today's forecast: 100% chance of being tired.",
    "I'm not lazy, I'm on energy-saving mode.",
    "The best bridge between despair and hope is a good night's sleep. Still searching.",

    // === SAVAGE OBSERVATIONS (10) ===
    "You're not tired, you're just existing wrong.",
    "Your phone has a bedtime reminder. It's been ignored 847 times.",
    "That 'quick 5-minute scroll' just cost you 2 hours of sleep.",
    "You set an alarm for 7am like you're actually going to get up at 7am.",
    "Your bed is literally right there and you're still on your phone.",
    "Saying 'just one more episode' is a legal contract with insomnia.",
    "The floor is sleep. The furniture is poor choices.",
    "You have time to scroll but no time to sleep. Interesting.",
    "Your future self would like a word about your current decisions.",
    "Plot twist: The monster under your bed is your unfinished tasks."
  ],

  /**
   * Get a random fun fact
   */
  getRandomFunFact() {
    const index = Math.floor(Math.random() * this.funFacts.length);
    return this.funFacts[index];
  },

  /**
   * Get fun fact by index (for deterministic selection)
   */
  getFunFactByIndex(index) {
    return this.funFacts[index % this.funFacts.length];
  },

  /**
   * Get total count
   */
  getFactCount() {
    return this.funFacts.length;
  }
};

// Make available globally
window.Humor = Humor;
