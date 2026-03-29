import type { Project } from '../../types';

export const PROJECTS: Project[] = [
  {
    name: 'NeuraSync',
    year: '2024',
    status: 'PRODUCTION',
    desc: 'AI-powered health & fitness tracking app with real-time biometric analysis. Features ML Kit integration for activity recognition and personalized coaching via on-device inference.',
    tags: ['Kotlin', 'Jetpack Compose', 'ML Kit', 'Room', 'Coroutines', 'Hilt'],
  },
  {
    name: 'FlowCart',
    year: '2024',
    status: 'PRODUCTION',
    desc: 'Cross-platform e-commerce SDK built with Kotlin Multiplatform. Shared business logic across Android and iOS with native UI on both platforms. Handles 50k+ daily transactions.',
    tags: ['KMP', 'Compose Multiplatform', 'Ktor', 'SQLDelight', 'Swift'],
  },
  {
    name: 'PocketLedger',
    year: '2023',
    status: 'PRODUCTION',
    desc: 'Personal finance management app with bank sync, smart NLP categorization, and predictive budgeting. End-to-end encrypted with a local-first architecture.',
    tags: ['Kotlin', 'Compose', 'WorkManager', 'DataStore', 'Retrofit', 'Plaid API'],
  },
  {
    name: 'NightOwl',
    year: '2023',
    status: 'PRODUCTION',
    desc: 'Intelligent dark mode scheduler adapting to ambient light sensors and user circadian rhythms. Featured on Google Play\'s Editor\'s Choice. 200k+ downloads.',
    tags: ['Kotlin', 'Accessibility API', 'Sensors', 'Broadcast Receivers', 'MVVM'],
  },
  {
    name: 'StreamKit',
    year: '2022',
    status: 'ARCHIVED',
    desc: 'High-performance media player library for Android. Custom ExoPlayer extensions with adaptive bitrate streaming, DRM support, and a fully Compose-based playback UI.',
    tags: ['Kotlin', 'ExoPlayer', 'Media3', 'Compose', 'DRM', 'HLS/DASH'],
  },
];
