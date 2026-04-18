export function generateRoasts(name, habits, intensity) {
    let score = Math.floor(Math.random() * 40) + 20; // Base score 20-60

    // Increase score based on habits
    if (habits.procrastinator) score += 10;
    if (habits.coffeeAddict) score += 5;
    if (habits.doomScroller) score += 15;
    if (habits.ghostsTexts) score += 10;

    // Adjust based on intensity
    score += Math.floor((intensity / 100) * 30);

    if (score > 100) score = 100;
    if (score < 1) score = 1;

    // Weak Spots
    const weakSpots = [];
    if (habits.procrastinator) weakSpots.push("Time Management (Non-existent)");
    if (habits.coffeeAddict) weakSpots.push("Caffeine-Dependent Nervous System");
    if (habits.doomScroller) weakSpots.push("Screen-Time Induced Delusions");
    if (habits.ghostsTexts) weakSpots.push("Emotional Availability of a Brick");

    if (weakSpots.length === 0) weakSpots.push("Unbearably Basic Aura");

    const weakSpot = weakSpots[Math.floor(Math.random() * weakSpots.length)];

    const roastPools = {
        mild: [
            `${name}, your vibe is like a cloudy day at the beach.`,
            `I've seen more energy in a sleeping sloth, ${name}.`,
            `You're the human equivalent of a participation trophy.`,
            `${name}, your most interesting trait is a default wallpaper.`,
            `You put the 'pro' in procrastinator.`
        ],
        savage: [
            `${name}, your screen time is higher than your credit score.`,
            `You ghost people because even YOU don't want to talk to you.`,
            `If doomscrolling burned calories, you'd be a supermodel.`,
            `Your caffeine addiction is just a substitute for a personality.`,
            `You say 'I work well under pressure' but you just cry and panic.`
        ],
        nuclear: [
            `${name}, the only thing you finish is your phone battery.`,
            `You're a background character in your own life story.`,
            `Your aura is so weak it couldn't power a digital watch.`,
            `You ghost texts because you're terrified of human connection.`,
            `Even AI struggles to find something interesting about you.`
        ]
    };

    const pool = intensity > 70 ? roastPools.nuclear : intensity > 40 ? roastPools.savage : roastPools.mild;

    const selectedLines = [];
    while (selectedLines.length < 5) {
        const line = pool[Math.floor(Math.random() * pool.length)];
        if (!selectedLines.includes(line)) {
            selectedLines.push(line);
        }
    }

    return {
        score,
        weakSpot,
        lines: selectedLines
    };
}
