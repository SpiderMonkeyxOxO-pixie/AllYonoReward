// Real download/referral URLs supplied by the site owner, keyed by game slug.
// Two lines from the source list were not usable and are intentionally
// omitted here:
//   - "Jaiho777vip" (jaiho777vip.site) duplicated Jaiho 777's own code
//     (RZPNPWJBVJQ) under a different mirror domain — jaiho-777 below keeps
//     the first-supplied URL (jaiho77790.com); the mirror was dropped rather
//     than guessed at.
//   - Any game with no supplied URL at all was removed from the directory
//     entirely (see GAME_ICON_MAP in copy-assets.mjs): Ind Bingo, Spin Crush,
//     Spin Lucky. (101Z was removed for the same reason, then restored once
//     its URL was supplied.)
// Two URLs had stray trailing text from the paste, cleaned up here:
//   - 777 Game: trailing "www.777game7.com" text dropped.
//   - Love Rummy: trailing URL-encoded emoji ("%F0%9F%94%97") dropped.
export const DOWNLOAD_URL_MAP = {
  "101z": "/go/101z",
  "567-slots": "/go/567-slots",
  "777-game": "https://www.777game0.com/?code=H53SKREANMZ&t=1782649361",
  "789-jackpot": "/go/789-jackpots",
  "abc-rummy": "/go/abc-rummy",
  "bet-213": "https://www.bet213.cc/?code=2QT8E6SY5R3&t=1782033957",
  "bingo-101": "/go/bingo-101",
  "boss-rummy": "/go/boss-rummy",
  "club-inr": "/go/club-inr",
  "game-rummy": "/go/game-rummy",
  "gogo-rummy": "/go/gogo-rummy",
  "hi-rummy": "/go/hi-rummy",
  "hindi-777": "/go/hindi-777",
  "ind-club": "/go/ind-club",
  "ind-rummy": "/go/ind-rummy",
  "ind-slots": "/go/ind-slots",
  "inr-rummy": "/go/inr-rummy",
  "jaiho-777": "/go/jaiho-777",
  "jaiho-91": "/go/jaiho-91",
  "jaiho-arcade": "/go/jaiho-arcade",
  "jaiho-rummy": "https://jaihorummy.vip/?code=3NPSEJRCPZW&t=1782363623",
  "jaiho-slot": "/go/jaiho-slots",
  "jaiho-spin": "https://18jaihospingames.com/?code=416GL765W3A&t=1782364119",
  "jaiho-win": "/go/jaiho-win",
  "joy-rummy": "/go/joy-rummy",
  "love-rummy": "/go/love-rummy",
  "max-rummy": "/go/max-rummy",
  "maha-games": "/go/maha-games",
  "mbm-bet": "/go/mbm-bet",
  "neta-vip": "/go/neta-vip",
  "ok-rummy": "/go/ok-rummy",
  "rumble-rummy": "/go/rumble-rummy",
  "rummy-91": "https://rummy91g.com/?code=UXT3ZZWQHX8&t=1782456098",
  "rummy-ludo": "/go/rummy-ludo",
  "rummy-77": "https://rummy77r.net/?code=F3VZY2CL5KV&t=1782648996",
  "rummy-888": "/go/rummy-888",
  "saga-slots": "/go/saga-slots",
  "share-slots": "https://share0022.com/?code=YAZRMEX5W98&t=1782459612",
  "slot-spin": "https://www.slotsspinj.com/?code=C1A5F6PQW4M&t=1782470064",
  "slots-winner": "/go/slots-winner",
  "spin-gold": "/go/spin-gold",
  "spin-winner": "/go/spin-winner",
  "spin-101": "/go/spin-101",
  "spin-777": "https://spin777-t.com/?code=YLWAEF9UZ9W&t=1782473441",
  "top-rummy": "https://www.toprummy.cc/?code=M4G2WX7PAUF&t=1782475234",
  "yes-spin": "/go/yes-spin",
  "yn-777": "/go/yn-777",
  "yono-arcade": "/go/yono-arcade",
  "yono-games": "/go/yono-games",
  "yono-rummy": "/go/yono-rummy",
  "yono-slots": "/go/yono-slots",
  "yono-vip": "/go/yono-vip",
  "yono-777": "/go/yono-777",
};
