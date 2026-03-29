import type { ResumeEntry, Skill } from '../../types';

export const WORK_EXPERIENCE: ResumeEntry[] = [
  {
    role: 'Senior Software Engineer – Android',
    company: 'TechCorp Solutions',
    period: '2022 – Present',
    location: 'Remote',
    points: [
      'Led migration of monolithic Android app to modular architecture, reducing build times by 60%',
      'Architected and shipped KMP SDK shared across Android and iOS, enabling 40% code reuse',
      'Mentored team of 4 engineers; led bi-weekly architecture reviews',
      'Implemented custom Compose animation system reducing UI jank complaints by 85%',
    ],
  },
  {
    role: 'Android Engineer',
    company: 'Startup Labs',
    period: '2020 – 2022',
    location: 'Hybrid',
    points: [
      'Built core features for fintech app serving 500k+ MAU using MVVM and clean architecture',
      'Integrated ML Kit for document scanning, reducing manual data entry by 70%',
      'Owned performance optimization initiative: 40% improvement in app startup time',
    ],
  },
  {
    role: 'Junior Android Developer',
    company: 'DevHouse Agency',
    period: '2018 – 2020',
    location: 'On-site',
    points: [
      'Delivered 12+ Android applications across e-commerce, health, and education verticals',
      'Established code review culture and Git branching strategy for team of 8',
    ],
  },
];

export const SKILLS: Skill[] = [
  { label: 'LANGUAGES',    value: 'Kotlin, Java, Swift, Python'          },
  { label: 'UI',           value: 'Jetpack Compose, XML, SwiftUI'        },
  { label: 'ARCHITECTURE', value: 'MVVM, MVI, Clean Architecture'        },
  { label: 'ASYNC',        value: 'Coroutines, Flow, RxJava, LiveData'   },
  { label: 'NETWORKING',   value: 'Retrofit, Ktor, OkHttp, GraphQL'      },
  { label: 'DATABASE',     value: 'Room, SQLDelight, Realm, SQLite'      },
  { label: 'DI',           value: 'Hilt, Dagger 2, Koin'                 },
  { label: 'TESTING',      value: 'JUnit, Mockk, Espresso, Turbine'      },
  { label: 'PLATFORM',     value: 'KMP, Android SDK, Firebase'           },
  { label: 'TOOLS',        value: 'Git, Gradle, GitHub Actions, Jira'    },
];

export const CERTIFICATIONS: string[] = [
  'Google Associate Android Developer · 2021',
  'Kotlin Multiplatform Mobile Developer · JetBrains · 2023',
  'AWS Certified Developer – Associate · 2022',
];
