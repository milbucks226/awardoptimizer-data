// Live transfer bonuses — single source of truth, served from the public
// awardoptimizer-data repo (GitHub Pages) so daily prune/add updates cost
// ZERO Netlify deploys. Maintained by ~/bin/theo-bonus-check on the Pi.
// The 5 consumer pages load this BEFORE award-data.js, which falls back to
// a static copy if this file fails to load.
window.__LIVE_BONUSES = {
  "rove-turkish-50pct-2026-12": {
    "id": "rove-turkish-50pct-2026-12",
    "from": "Rove Miles",
    "to": "Turkish Airlines Miles&Smiles",
    "bonus": 0.5,
    "expires": "2026-12-24",
    "source": "https://frequentmiler.com/50-65-transfer-bonus-to-turkish-milessmiles-from-rove-miles/",
    "verified": "2026-12-18",
    "notes": "Most members 50% through 11:59pm ET Dec 24 2026. Platinum 60%. Diamond 65%. Stored rate is the 50% that applies unless the account is Platinum or Diamond."
  },
  "rove-jal-50pct-2026-12": {
    "id": "rove-jal-50pct-2026-12",
    "from": "Rove Miles",
    "to": "Japan Airlines Mileage Bank",
    "bonus": 0.5,
    "expires": "2026-12-24",
    "source": "https://frequentmiler.com/up-to-65-transfer-bonus-to-japan-airlines-mileage-bank-from-rove-miles/",
    "verified": "2026-12-18",
    "notes": "Most members 50% through 11:59pm ET Dec 24 2026. Platinum 60%. Diamond 65%. Stored rate is the 50% that applies unless the account is Platinum or Diamond. New JAL accounts cannot book awards for 7 days."
  },
  "payrewards-jetblue-40pct-2027-01": {
    "id": "payrewards-jetblue-40pct-2027-01",
    "from": "PayRewards Points",
    "to": "JetBlue TrueBlue",
    "bonus": 0.4,
    "expires": "2027-01-15",
    "source": "https://frequentmiler.com/payrewards-adds-jetblue-as-a-transfer-partner-with-a-40-transfer-bonus/",
    "verified": "2026-12-18",
    "notes": "40% through Jan 15 2027. Must pay at least $5,000 in bills through PayRewards first. Bonus capped at 100,000 TrueBlue points."
  },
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
