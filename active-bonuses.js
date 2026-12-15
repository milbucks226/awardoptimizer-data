// Live transfer bonuses — single source of truth, served from the public
// awardoptimizer-data repo (GitHub Pages) so daily prune/add updates cost
// ZERO Netlify deploys. Maintained by ~/bin/theo-bonus-check on the Pi.
// The 5 consumer pages load this BEFORE award-data.js, which falls back to
// a static copy if this file fails to load.
window.__LIVE_BONUSES = {
  "cap1-copa-30pct-2026-12": {
    "id": "cap1-copa-30pct-2026-12",
    "from": "Capital One Miles",
    "to": "Copa ConnectMiles",
    "bonus": 0.3,
    "expires": "2026-12-31",
    "source": "https://frequentmiler.com/copa-added-as-new-capital-one-transfer-partner-21-5-30-launch-transfer-bonus/",
    "verified": "2026-12-02",
    "notes": "30% launch bonus extended through 11:59pm ET Dec 31 2026. Base ratio stays 2:1.5 (1,000 Capital One miles = 750 ConnectMiles); with the bonus, 1,000 Capital One miles = 975 ConnectMiles. Minimum transfer 1,000 miles."
  },
  "amex-avianca-10pct-2026-11": {
    "id": "amex-avianca-10pct-2026-11",
    "from": "Amex Membership Rewards",
    "to": "Avianca LifeMiles",
    "bonus": 0.1,
    "expires": "2026-12-16",
    "source": "https://frequentmiler.com/10-transfer-bonus-to-avianca-lifemiles-from-amex-membership-rewards/",
    "verified": "2026-11-17",
    "notes": "10% bonus (1,000 = 1,100); through Dec 16 2026. Minimum 1,000 points, maximum 750,000."
  },
  "amex-hilton-30pct-2026-12": {
    "id": "amex-hilton-30pct-2026-12",
    "from": "Amex Membership Rewards",
    "to": "Hilton Honors",
    "bonus": 0.3,
    "expires": "2026-12-31",
    "source": "https://frequentmiler.com/amex-membership-rewards-hilton-honors-30-percent-transfer-bonus/",
    "verified": "2026-12-15",
    "notes": "30% bonus through 11:59pm MST Dec 31 2026 (starts 12:00am MST Dec 14). Base ratio 1,000 Membership Rewards = 2,000 Hilton; with the bonus, 1,000 = 2,600. Minimum transfer 1,000 points. Posted terms call it an exclusive offer, so confirm the boosted ratio shows on the account."
  },
  "chase-virginatlantic-40pct-2026-11": {
    "id": "chase-virginatlantic-40pct-2026-11",
    "from": "Chase Ultimate Rewards",
    "to": "Virgin Atlantic Flying Club",
    "bonus": 0.4,
    "expires": "2026-12-30",
    "source": "https://www.doctorofcredit.com/chase-ultimate-rewards-40-transfer-bonus-to-virgin-atlantic-11-4-4/",
    "verified": "2026-11-18",
    "notes": "40% bonus (1:1.4); valid until Dec 30 2026. Separate from the Amex and Capital One Virgin bonuses."
  }
};
