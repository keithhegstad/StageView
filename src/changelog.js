// ── What changed in each version ────────────────────────────────────────────
// Newest first. Shown after an update (the celebration) and published as the
// GitHub release notes, which is what the update prompt shows on other PCs.
// The release build fails if the version being released has no entry here.
// Write for the people watching the screens: what they'll notice, in plain words.

const CHANGELOG = [
  {
    version: '1.3.4',
    changes: [
      {
        title: 'A control panel made for tablets',
        detail: 'The browser control panel has big camera buttons, numbered to match the Stream Deck and Companion URLs, and larger, easier-to-read text. Every button is now easy to hit with a finger.',
      },
      {
        title: 'See which camera is on screen',
        detail: 'The camera you picked turns white with a red "On screen" marker, so it stands out at a glance.',
      },
      {
        title: 'A calmer look',
        detail: 'The control panel now uses plain greys and white. Green and red only show whether a PC is connected or something went wrong.',
      },
    ],
  },
  {
    version: '1.3.3',
    changes: [
      {
        title: 'UDP and SRT cameras play',
        detail: 'Cameras added with a udp:// or srt:// address now show video. Before, they stayed on the loading spinner.',
      },
      {
        title: 'Calmer when a camera is unreachable',
        detail: 'A camera that refuses the connection is retried less and less often instead of every second, and after a few tries you see a message saying what is wrong.',
      },
      {
        title: 'Settings that stick',
        detail: 'Camera names with quotes keep their full name, saving while one camera fills the screen brings the grid back, and changing the network port no longer blanks the video until a restart.',
      },
      {
        title: 'Safer settings file',
        detail: 'A power cut while saving can no longer wipe the camera list. A settings file that can\'t be read is kept as config.json.unreadable for recovery.',
      },
      {
        title: 'The window remembers its place',
        detail: 'Closing StageView while it is minimized no longer makes it forget where its window was.',
      },
    ],
  },
  {
    version: '1.3.1',
    changes: [
      {
        title: 'Confetti straight from the news',
        detail: 'After an update, confetti bursts from the panel that lists what changed. The curtains are gone, so the changes appear straight away.',
      },
      {
        title: 'A simpler update prompt',
        detail: 'The velvet band above the update prompt is gone, and the close button is back in its corner.',
      },
      {
        title: 'Every screen hears what is new',
        detail: 'Screens still being set up, or with their cameras removed, now see what changed after an update instead of skipping it.',
      },
    ],
  },
  {
    version: '1.3.0',
    changes: [
      {
        title: 'Daily update checks',
        detail: 'StageView looks for a new version once a day, so screens that run for weeks stay current.',
      },
      {
        title: 'The update prompt steps aside',
        detail: 'If nobody answers within 10 minutes it closes by itself and asks again at the next daily check.',
      },
      {
        title: 'See what changed',
        detail: 'The update prompt lists what is new in a version, and so does the screen you see after updating.',
      },
    ],
  },
  {
    version: '1.2.1',
    changes: [
      {
        title: 'Cameras find the right network',
        detail: 'Multicast cameras now join on the camera network adapter, even with VPN, Hyper-V, WSL or Docker adapters active. You can choose the adapter in Settings.',
      },
      {
        title: 'Live stream health',
        detail: "Settings shows each camera's frame rate over the last three minutes, with dips and dropouts marked.",
      },
      {
        title: 'A calmer interface',
        detail: 'New camera labels, toolbar, camera menu and settings, made to read well from across a room.',
      },
      {
        title: 'Recovers on its own',
        detail: 'Streams can no longer outlive StageView or block it after a restart, and a camera that falls behind picks up again at the next clean frame.',
      },
      {
        title: 'More cameras supported',
        detail: 'RTSP cameras work again, and H.265 cameras play on PCs that can decode them.',
      },
      {
        title: 'Safer on the network',
        detail: 'Camera video is only shown to StageView itself, and remote control can require an access token.',
      },
    ],
  },
];

if (typeof module !== 'undefined') module.exports = { CHANGELOG };
