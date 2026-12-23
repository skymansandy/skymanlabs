import type { AppEntry } from "../types";
import icon from "./icon.png";
import featureGraphic from "./feature-graphic.jpg";
import shot1 from "./screenshots/shot-1.webp";
import shot2 from "./screenshots/shot-2.webp";
import shot3 from "./screenshots/shot-3.webp";
import shot4 from "./screenshots/shot-4.webp";
import shot5 from "./screenshots/shot-5.webp";
import shot6 from "./screenshots/shot-6.webp";
import shot7 from "./screenshots/shot-7.webp";
import shot8 from "./screenshots/shot-8.webp";

// bundle id: com.skymanlabs.bitmap
export const bitmap: AppEntry = {
  id: "bitmap",
  name: "BitMap",
  category: "app",
  tagline: "Find your crew. No signal needed.",
  icon,
  featureGraphic,
  screenshots: [shot1, shot2, shot3, shot4, shot5, shot6, shot7, shot8],
  play: "", // TODO: Play URL once the listing is public (shows "Coming soon" until set)
  appStore: "", // TODO: App Store URL once published
  description:
    "BitMap helps you find your friends at festivals and concerts when the phone network gives up. Set up your crew before the show, and at the event your phones pass each other's spots over Bluetooth, so everyone shows up on one offline map. Chat, send a “Come to me” ping or raise an SOS, all with no signal. No account, no ads, and no server: your spot only ever reaches your crew.",
  features: [
    {
      title: "Your crew on one map",
      detail: "Every friend as a pin, with distance and how fresh their spot is.",
    },
    {
      title: "No signal needed",
      detail: "Phones relay spots for each other over Bluetooth, hop by hop through the crowd.",
    },
    {
      title: "Chat and SOS offline",
      detail: "Messages, pings and a hold-to-send SOS that reaches locked phones.",
    },
    {
      title: "Private by design",
      detail: "Encrypted with your crew's key. Relaying phones can't read it.",
    },
  ],
  guide: {
    intro:
      "BitMap works in two moments: before the show, while you still have signal, you set up your crew and save the map. At the show, everything runs over Bluetooth between your crew's phones.",
    paths: [
      {
        title: "Before the show",
        tab: "Before",
        intro: "Do this at home or on the way, while you still have internet.",
        steps: [
          {
            screen: "Welcome",
            title: "Pick a name and colour",
            detail:
              "Tap Get started, choose the name and pin colour your crew will see, and allow location. “While using the app” is all BitMap needs.",
          },
          {
            screen: "Home",
            title: "Start a crew, or scan a friend's code",
            detail:
              "One person taps Start a crew and shows the QR code (or shares the invite link). Everyone else taps Scan a friend's code. Starting or joining turns BitMap on and asks for Bluetooth and notifications one card at a time.",
          },
          {
            screen: "Map",
            title: "Let the venue map save",
            detail:
              "With internet on, BitMap saves the map around your venue by itself; the pill shows “Saving the venue map”. To save more areas, open Settings › Offline maps.",
          },
        ],
      },
      {
        title: "At the show",
        tab: "At the show",
        intro: "No signal needed from here on. Keep BitMap on and your crew appears on the map.",
        steps: [
          {
            screen: "Map",
            title: "See your crew",
            detail:
              "Each friend is a pin. Tap one for their distance and how fresh their spot is, then tap Find for an arrow that points the way.",
          },
          {
            screen: "Chat",
            title: "Message the crew",
            detail:
              "Messages hop phone to phone. Send a “Come to me” ping with your spot in one tap. You'll see Delivered, then Seen by each friend.",
          },
          {
            screen: "Chat",
            title: "SOS",
            detail:
              "In the chat header, hold SOS for 3 seconds. Every friend gets the alert, even with their phone locked, and you see how many got it. Tap “I'm safe” to end it.",
          },
          {
            screen: "Settings",
            title: "Save battery",
            detail:
              "Pick Live, Balanced or Saver under Battery. To stop completely, tap the power button in the pill: BitMap turns off its radio, location and notifications until you turn it back on.",
          },
        ],
      },
    ],
    tips: [
      {
        title: "The more, the wider",
        detail:
          "Every crew phone relays spots for the others, so a friend out of your Bluetooth range can still reach you through someone in between.",
      },
      {
        title: "Mesh diagnostics",
        detail:
          "Tap the text in the status pill to see who's reachable and how many hops away they are.",
      },
    ],
  },
  faq: [
    {
      title: "The basics",
      items: [
        {
          question: "Does BitMap really work with no signal?",
          answer:
            "Yes. At the event it only uses Bluetooth between your crew's phones. You need internet once, beforehand, to set up the crew and save the venue map.",
        },
        {
          question: "Do I need an account?",
          answer:
            "No. You pick a name and colour on your phone. There's nothing to sign up for and no server holding your data.",
        },
        {
          question: "How far does it reach?",
          answer:
            "Phone to phone, Bluetooth typically reaches tens of metres in a crowd. Every crew phone in between relays spots further, so the more friends who join, the wider your net.",
        },
        {
          question: "Does it drain my battery?",
          answer:
            "BitMap is built for a long day. Choose Saver in Settings for the longest battery life, or turn BitMap off between sets with the power button.",
        },
      ],
    },
    {
      title: "Privacy",
      items: [
        {
          question: "Who can see where I am?",
          answer:
            "Only members of your crew. Spots and messages are encrypted with your crew's key, so other phones that relay them can't read them.",
        },
        {
          question: "Does BitMap track me in the background?",
          answer:
            "Only while BitMap is on, and you always see it: a notification shows while it's sharing. Turn it off and it stops using location and Bluetooth entirely.",
        },
      ],
    },
  ],
  privacy: {
    effectiveDate: "23 December 2026",
    posture:
      "BitMap has no account and no server. Your spot and messages travel directly between your crew's phones over Bluetooth, encrypted with your crew's key. We never receive your location, messages or crew.",
    onDevice:
      "Your name, colour, crew, crew key, messages, your crew's last-known spots and saved maps are stored only on your device. They're sent only to your crew's phones, never to us, and BitMap doesn't back them up to the cloud.",
    permissions: [
      {
        name: "Location",
        reason:
          "To show you on the map and share your spot with your crew while BitMap is on. On Android a notification shows while it's sharing; BitMap doesn't request background-location access.",
      },
      {
        name: "Bluetooth / nearby devices",
        reason:
          "To find your crew's phones nearby and pass spots, messages and SOS alerts between them with no signal.",
      },
      {
        name: "Camera",
        reason: "Only to scan a friend's crew QR code. Images aren't stored or sent anywhere.",
      },
      {
        name: "Notifications",
        reason: "For messages, pings and SOS alerts from your crew, and to show that BitMap is sharing.",
      },
      {
        name: "Internet",
        reason:
          "Only to download map tiles and search for a venue before the show. Your location and messages never go over the internet.",
      },
    ],
    thirdParties: [
      "OpenFreeMap: serves the map tiles BitMap downloads (receives your IP address and the map area requested)",
      "OpenStreetMap Nominatim: venue search in Offline maps (receives the text you search for and your IP address)",
    ],
    children:
      "BitMap isn't directed at children under 13, and we don't knowingly collect information from anyone, including children.",
  },
  terms: {
    effectiveDate: "23 December 2026",
    appSpecific: [
      {
        title: "Not an emergency service",
        body: "BitMap's SOS only alerts members of your crew who are within reach of the Bluetooth mesh. It doesn't contact emergency services and can't guarantee delivery. In an emergency, contact the venue's staff or call your local emergency number.",
      },
      {
        title: "Spots are estimates",
        body: "Locations come from your phone's GPS and can be out of date or tens of metres off, especially in crowds and between buildings. Use them as a guide.",
      },
    ],
  },
  acknowledgements: [
    {
      name: "OpenStreetMap",
      detail: "Map data and venue search (Nominatim). © OpenStreetMap contributors.",
      license: "ODbL 1.0",
      href: "https://www.openstreetmap.org/copyright",
    },
    {
      name: "OpenFreeMap",
      detail: "Map tiles and styles.",
      license: "MIT",
      href: "https://openfreemap.org",
    },
    {
      name: "MapLibre",
      detail: "Map rendering (maplibre-compose and MapLibre Native).",
      license: "BSD-2-Clause",
      href: "https://github.com/maplibre",
    },
    {
      name: "bitchat",
      detail: "Inspiration for the Bluetooth mesh design. No code is copied.",
      license: "Public domain (Unlicense)",
      href: "https://github.com/permissionlesstech/bitchat",
    },
    {
      name: "Poppins and Inter",
      detail: "Typefaces used in the app.",
      license: "SIL Open Font License 1.1",
      href: "https://fonts.google.com",
    },
    {
      name: "Kotlin and Compose Multiplatform",
      detail: "The language and UI toolkit.",
      license: "Apache 2.0",
      href: "https://www.jetbrains.com/compose-multiplatform/",
    },
    {
      name: "cryptography-kotlin",
      detail: "AES-GCM and ECDSA for crew encryption and signed venues.",
      license: "Apache 2.0",
      href: "https://github.com/whyoleg/cryptography-kotlin",
    },
  ],
};
