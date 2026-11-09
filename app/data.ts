export type AppInfo = {
  slug: string;
  name: string;
  shortName: string;
  eyebrow: string;
  headline: string;
  description: string;
  platform: string;
  accent: string;
  appStoreUrl?: string;
  availability: string;
  features: string[];
  faq: { question: string; answer: string }[];
  privacy: { heading: string; body: string }[];
};

export const apps: AppInfo[] = [
  {
    slug: "metronome-pal",
    name: "MetronomePal",
    shortName: "MetronomePal",
    eyebrow: "Feel the beat",
    headline: "Keep perfect time wherever you play.",
    description:
      "A colorful, customizable metronome with responsive visuals, sound, and haptics across iPhone and Apple Watch.",
    platform: "iPhone & Apple Watch",
    accent: "violet",
    appStoreUrl: "https://apps.apple.com/app/id6784746784",
    availability: "Available on the App Store",
    features: [
      "Adjustable tempo, meter, sounds, and haptics",
      "Expressive pendulum and geometric visualizations",
      "Favorites for the configurations you use most",
      "Apple Watch sync, complication, and iPhone Live Activity",
    ],
    faq: [
      {
        question: "Can I use MetronomePal without an Apple Watch?",
        answer:
          "Yes. The iPhone app is a complete metronome on its own. Apple Watch adds a native wrist experience, haptics, favorites, and a tempo complication.",
      },
      {
        question: "Why can’t I feel haptics on my iPhone?",
        answer:
          "Beat haptics are an Apple Watch feature. On iPhone, use the visual and sound feedback options instead.",
      },
      {
        question: "How do settings sync?",
        answer:
          "When your iPhone and Apple Watch are paired and reachable, the apps use Apple’s WatchConnectivity framework to keep supported settings in sync.",
      },
      {
        question: "The tempo complication has not refreshed. What should I do?",
        answer:
          "Open MetronomePal on Apple Watch once, confirm the tempo, and return to the watch face. watchOS controls the final refresh timing for complications.",
      },
    ],
    privacy: [
      {
        heading: "Data collection",
        body: "MetronomePal does not collect, sell, or transmit personal information to the developer. The app contains no advertising or third-party analytics SDKs.",
      },
      {
        heading: "Settings and favorites",
        body: "Your metronome settings, themes, and favorites are stored on your devices. Supported settings may be exchanged directly between your paired iPhone and Apple Watch using Apple’s WatchConnectivity framework.",
      },
      {
        heading: "Apple services",
        body: "Apple may process App Store activity and device diagnostics according to your Apple settings and Apple’s privacy policy. Any diagnostic information Apple makes available to the developer is used only to improve reliability.",
      },
    ],
  },
  {
    slug: "piano-pal-plus",
    name: "Piano Pal Plus",
    shortName: "PianoPal+",
    eyebrow: "Learn by playing",
    headline: "Explore harmony with a piano that teaches back.",
    description:
      "Play, train your ear, understand chords, and turn music-theory ideas into progressions you can hear and share.",
    platform: "iPhone & iPad",
    accent: "blue",
    appStoreUrl: "https://apps.apple.com/app/id1496528201",
    availability: "Available on the App Store",
    features: [
      "Sampled piano with chord and functional-harmony labels",
      "Ear training for intervals, chords, progressions, and keys",
      "Progression builder with custom voicings and voice leading",
      "MIDI input, output, recording, sharing, and export",
    ],
    faq: [
      {
        question: "Does Piano Pal Plus require an external keyboard?",
        answer:
          "No. Everything works with the on-screen piano. A compatible USB, Bluetooth, or network MIDI device is optional.",
      },
      {
        question: "Where are my progressions and practice history stored?",
        answer:
          "They are stored locally on your device. Removing the app may also remove its locally stored data, so export anything you want to keep first.",
      },
      {
        question: "Can I export what I play?",
        answer:
          "Yes. You can record musical ideas and share them as standard MIDI files for use in other music apps and desktop software.",
      },
      {
        question: "My MIDI device is not appearing. What should I try?",
        answer:
          "Confirm the device is powered and connected, then reopen the MIDI destination picker. For Bluetooth devices, make sure they are connected through the app’s Bluetooth MIDI flow rather than only in system Bluetooth settings.",
      },
    ],
    privacy: [
      {
        heading: "Data collection",
        body: "Piano Pal Plus does not collect, sell, or transmit personal information to the developer. The app contains no advertising or third-party analytics SDKs.",
      },
      {
        heading: "Your musical data",
        body: "Saved progressions, training history, preferences, and recordings remain on your device unless you choose to export or share them. The developer cannot access this content.",
      },
      {
        heading: "MIDI connections",
        body: "MIDI input and output are used only to communicate with destinations you select. Piano Pal Plus does not upload MIDI activity to the developer.",
      },
      {
        heading: "Apple services",
        body: "Apple may process App Store activity and device diagnostics according to your Apple settings and Apple’s privacy policy. Any diagnostic information Apple makes available to the developer is used only to improve reliability.",
      },
    ],
  },
  {
    slug: "sequencer-pal",
    name: "Sequencer Pal",
    shortName: "Sequencer Pal",
    eyebrow: "Ideas into motion",
    headline: "Build beats, melodies, and progressions fast.",
    description:
      "A playful step sequencer with pad, piano-roll, and drum modes designed to keep musical ideas moving.",
    platform: "iPhone & iPad",
    accent: "coral",
    appStoreUrl: "https://apps.apple.com/app/id6791717937",
    availability: "Available on the App Store",
    features: [
      "Pad, piano-roll, and drum sequencing modes",
      "Velocity, note length, tempo, meter, and pattern controls",
      "Bundled instruments and drum kits",
      "MIDI output plus session and MIDI file sharing",
    ],
    faq: [
      {
        question: "Can I use Sequencer Pal without other music gear?",
        answer:
          "Yes. Built-in instruments and drum kits let you create and play complete patterns directly on your iPhone or iPad.",
      },
      {
        question: "Can Sequencer Pal control another synth?",
        answer:
          "Yes. Choose a compatible MIDI destination, including supported Bluetooth MIDI devices, and route your sequence to it.",
      },
      {
        question: "How do I move a session to another device?",
        answer:
          "Use the app’s share action to export the Sequencer Pal session, then open the shared file with Sequencer Pal on the other device.",
      },
      {
        question: "Can I use a sequence in a DAW?",
        answer:
          "Export it as a standard MIDI file, then import that file into a compatible DAW or music app.",
      },
    ],
    privacy: [
      {
        heading: "Data collection",
        body: "Sequencer Pal does not collect, sell, or transmit personal information to the developer. The app contains no advertising or third-party analytics SDKs.",
      },
      {
        heading: "Sessions and exports",
        body: "Your sessions and preferences are stored on your device. A session or MIDI file leaves the app only when you choose to export, share, or send it to a MIDI destination.",
      },
      {
        heading: "MIDI connections",
        body: "MIDI output is used only to communicate with destinations you select. Sequencer Pal does not upload MIDI activity to the developer.",
      },
      {
        heading: "Apple services",
        body: "Apple may process App Store activity and device diagnostics according to your Apple settings and Apple’s privacy policy. Any diagnostic information Apple makes available to the developer is used only to improve reliability.",
      },
    ],
  },
  {
    slug: "folio",
    name: "Folio",
    shortName: "Folio",
    eyebrow: "Your music, ready",
    headline: "Collect, mark up, and perform from every score.",
    description:
      "An iPad home for sheet music—import PDFs, scan paper, annotate with Apple Pencil, organize your library, and perform with focus.",
    platform: "iPad",
    accent: "gold",
    appStoreUrl: "https://apps.apple.com/app/id6793662901",
    availability: "Available on the App Store",
    features: [
      "PDF import and multipage camera scanning",
      "Apple Pencil annotation with undo and redo",
      "Folders, favorites, tags, composers, and instruments",
      "Custom staff paper, focused performance mode, and PDF export",
    ],
    faq: [
      {
        question: "What file types can I import?",
        answer:
          "Folio imports PDF sheet music. You can also scan paper music with the iPad camera or create customizable blank staff paper inside the app.",
      },
      {
        question: "Where is my library stored?",
        answer:
          "By default, the library is stored locally on your iPad. If you enable Store Library in iCloud, Folio moves and reads the library from your iCloud Drive container.",
      },
      {
        question: "Can I export my annotations?",
        answer:
          "Yes. Folio can export or print PDFs containing the page content together with your annotations.",
      },
      {
        question: "Why is the scan option unavailable?",
        answer:
          "Document scanning requires a supported physical iPad with a camera and camera permission. It is not available in the iPad Simulator.",
      },
    ],
    privacy: [
      {
        heading: "Data collection",
        body: "Folio does not collect, sell, or transmit personal information to the developer. The app contains no advertising, third-party analytics SDKs, or developer-operated network service.",
      },
      {
        heading: "Scores and annotations",
        body: "Imported PDFs, camera scans, staff paper, annotations, and library metadata are stored inside your Folio library. The developer cannot access your library.",
      },
      {
        heading: "iCloud",
        body: "Your library is stored locally unless you enable Store Library in iCloud. When enabled, Apple’s iCloud service stores and synchronizes the library through your Apple account, subject to Apple’s terms and privacy policy.",
      },
      {
        heading: "Camera access",
        body: "Folio requests camera access only when you choose to scan sheet music. Scanned pages are added to your library and are not sent to the developer.",
      },
      {
        heading: "Exports",
        body: "A score leaves Folio only when you choose to export, print, or share it using destinations available on your device.",
      },
    ],
  },
  {
    slug: "replay-pal",
    name: "ReplayPal",
    shortName: "ReplayPal",
    eyebrow: "Learn by ear",
    headline: "Slow it down. Loop it. Make it yours.",
    description:
      "A focused practice companion for recording or importing audio, slowing passages without changing pitch, and learning one section at a time.",
    platform: "iPhone & iPad",
    accent: "green",
    appStoreUrl: "https://apps.apple.com/app/id6813233319",
    availability: "Available on the App Store",
    features: [
      "Record lessons and musical ideas or import audio files",
      "Slow playback while preserving the original pitch",
      "Loop passages and organize recordings with sections and notes",
      "Trim recordings, save passages, and share audio or ReplayPal files",
    ],
    faq: [
      {
        question: "Can I import an existing recording?",
        answer:
          "Yes. Import a compatible audio file from Files or another app, then add sections, notes, and practice loops inside ReplayPal.",
      },
      {
        question: "Does changing the speed also change the pitch?",
        answer:
          "No. ReplayPal can slow playback while preserving the recording’s original pitch, so notes stay familiar while you practice at a comfortable tempo.",
      },
      {
        question: "Where are my recordings stored?",
        answer:
          "Recordings, sections, and notes are stored locally on your device. ReplayPal does not currently provide automatic cloud sync, so share anything you want to move to another device or keep elsewhere.",
      },
      {
        question: "Can I share a passage with someone else?",
        answer:
          "Yes. Share audio on its own, or send a ReplayPal file that includes the audio together with its section names, timestamps, and notes.",
      },
    ],
    privacy: [
      {
        heading: "Data collection",
        body: "ReplayPal does not collect, sell, or transmit personal information to the developer. The app contains no advertising, third-party analytics SDKs, or developer-operated network service.",
      },
      {
        heading: "Recordings and practice data",
        body: "Your recordings, imported audio, section names, timestamps, notes, and preferences are stored locally on your device. The developer cannot access this content.",
      },
      {
        heading: "Microphone access",
        body: "ReplayPal requests microphone access only when you choose to make a recording. Recorded audio is saved to your local library and is not sent to the developer.",
      },
      {
        heading: "Imports and exports",
        body: "Audio or ReplayPal files enter or leave the app only when you choose to import, export, or share them using destinations available on your device.",
      },
      {
        heading: "Apple services",
        body: "Apple may process App Store activity and device diagnostics according to your Apple settings and Apple’s privacy policy. Any diagnostic information Apple makes available to the developer is used only to improve reliability.",
      },
    ],
  },
];

export function getApp(slug: string) {
  return apps.find((app) => app.slug === slug);
}

export const supportEmail = "tropicalfogstudios@gmail.com";
export const lastUpdated = "September 18, 2026";
