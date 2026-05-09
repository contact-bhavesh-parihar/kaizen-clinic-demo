const services = [
  {
    id: 1,
    title: "PIVD Therapy",
    description:
      "Non-surgical management and rehabilitation for Prolapsed Intervertebral Disc (slipped disc) and related nerve compressions.",
    icon: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zM17.9 17.39c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z",
  },
  {
    id: 2,
    title: "Back & Neck Pain",
    description:
      "Targeted therapy to alleviate chronic back pain, cervical spondylosis, and postural neck strain.",
    icon: "M7 14c-1.66 0-3-1.34-3-3 0-1.31.84-2.41 2-2.83V4.5C6 3.12 7.12 2 8.5 2S11 3.12 11 4.5v3.67c1.16.42 2 1.52 2 2.83 0 1.66-1.34 3-3 3H7zm8.5-2c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5.67 1.5 1.5 1.5 1.5-.67 1.5-1.5zM20 18H4v2h16v-2zm-1-4c0-1.66-1.34-3-3-3-.35 0-.69.06-1 .17V5.5C15 4.12 16.12 3 17.5 3S20 4.12 20 5.5v6.67c1.16.42 2 1.52 2 2.83 0 1.66-1.34 3-3 3h-3c-1.66 0-3-1.34-3-3s1.34-3 3-3h3z",
  },
  {
    id: 3,
    title: "Post-Surgical Rehab",
    description:
      "Comprehensive recovery programs following orthopedic surgeries to restore natural movement and strength.",
    icon: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-14c-1.1 0-2 .9-2 2v4h2V8h2v4h2V8c0-1.1-.9-2-2-2h-2z",
  },
  {
    id: 4,
    title: "Sports Injuries",
    description:
      "Rapid rehabilitation and injury management for athletes and active individuals to safely return to play.",
    icon: "M20.45 6c-.35-.78-.86-1.49-1.49-2.12C17.83 2.77 16 2 14 2c-1.26 0-2.43.35-3.45.96C9.53 2.35 8.36 2 7.1 2 5.1 2 3.27 2.77 2.14 3.88c-.63.63-1.14 1.34-1.49 2.12-.35.78-.55 1.62-.55 2.5C.1 11.12 1.52 13.49 3.63 15.5L12 22l8.37-6.5c2.11-2.01 3.53-4.38 3.53-7C23.9 7.62 23.7 6.78 20.45 6zM12 20l-7.37-5.73C2.75 12.47 1.5 10.48 1.5 8.5c0-.72.17-1.39.48-2 .31-.61.75-1.15 1.27-1.62C4.15 4 5.57 3.4 7.1 3.4c.98 0 1.9.27 2.72.76l.68.41.68-.41C12 3.67 12.92 3.4 14 3.4c1.53 0 2.95.6 3.85 1.48.52.47.96 1.01 1.27 1.62.31.61.48 1.28.48 2 0 1.98-1.25 3.97-3.13 5.77L12 20z",
  },
  {
    id: 5,
    title: "Joint Pain Management",
    description:
      "Treatment strategies for knee osteoarthritis, frozen shoulder, and generalized joint mobility issues.",
    icon: "M17.66 5.41l-1.41 1.41-3.17-3.17-1.41 1.42 3.17 3.17-1.42 1.41-3.17-3.17L8.84 7.9l3.17 3.17-1.42 1.41-3.17-3.17-1.41 1.42 3.17 3.17-4.24 4.24 2.83 2.83 12.02-12.02-1.13-3.54zM5.41 20L4 18.59l7.72-7.72 1.41 1.41L5.41 20z",
  },
  {
    id: 6,
    title: "Electrotherapy",
    description:
      "Pain relief and muscle stimulation using modern mechanical and electrotherapy equipment.",
    icon: "M20 7l-8-4-8 4v10l8 4 8-4V7zm-8-2.16L18.74 8 12 11.16 5.26 8 12 4.84zM5 9.5l6 3v6.83l-6-3V9.5zm8 9.83v-6.83l6-3v6.83l-6 3z",
  },
  {
    id: 7,
    title: "Neuro Rehabilitation",
    description:
      "Specialized therapies for stroke recovery, balance disorders, and nerve-related mobility issues.",
    icon: "M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm7 13H5v-.23c0-.62.28-1.2.76-1.58C7.47 15.82 9.64 15 12 15s4.53.82 6.24 2.19c.48.38.76.97.76 1.58V19z",
  },
  {
    id: 8,
    title: "Ergonomic Counselling",
    description:
      "Posture correction and workplace ergonomic advice to prevent and manage lifestyle-induced pain.",
    icon: "M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-1 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4C8.67 8 8 7.33 8 6.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 5 14.5 5s1.5.67 1.5 1.5S15.33 8 14.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 9 17.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z",
  },
];

export default services;
