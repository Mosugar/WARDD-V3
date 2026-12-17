// "Session Recap" example shown under the packs (the "Sess rec." video included
// in the Pro and Premium packs). Currently: Rachid Goudi — Goudi Session Recap.
//
// video: the recap as an MP4 in /public, e.g. "/videos/goudi-session-recap.mp4".
//   When set, it plays right in the frame (it only loads when the visitor presses play).
//   When empty, the cover opens the Reel on Instagram instead.
// reelUrl: the Instagram Reel link, as copied from the app or the browser
//   (/reel/, /reels/ or /p/ links, with or without "?igsh=..."). Used for the
//   "Voir sur Instagram" button.
// poster: cover image in /public, shown until the video plays.
// With neither video nor reelUrl, the block is hidden.
export const SESSION_RECAP = {
  video: "",
  reelUrl: "https://www.instagram.com/reel/Df-NtvFqJL0/?knvt=MTNrY2k1cDIwNXYzbw==",
  poster: "/images/packs/goudi-recap.jpg",
};
