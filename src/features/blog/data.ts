import type { BlogPost } from '../../types';

export const POSTS: BlogPost[] = [
  {
    id: 'coroutines-vs-rxjava',
    title: 'Coroutines vs RxJava: A Practical Migration Guide',
    date: '2025-11-15',
    readTime: '8 min',
    tags: ['Kotlin', 'Coroutines', 'RxJava'],
    excerpt:
      "After migrating three large-scale production apps from RxJava to Kotlin Coroutines, here's what I learned. The performance gains are real, but the mental model shift is significant.",
    body: `The journey from RxJava to Coroutines is one of the most common refactors in Android development today. Having done this across three large codebases, I can share practical patterns that make the transition smooth.

Start with your ViewModel layer. Replace Observable<T> with StateFlow<T> and Single<T> with suspend fun. The bidirectional nature of channels maps well to RxJava subjects. Use callbackFlow for wrapping legacy callback-based APIs.

Error handling changes fundamentally — instead of onError chains, you compose with runCatching or structured try-catch blocks. This actually results in cleaner, more readable code in most cases.

Testing is where you'll feel the biggest win. Turbine + coroutines test dispatchers replace TestScheduler with a much simpler API.`,
  },
  {
    id: 'lazy-column-perf',
    title: 'Building Performant Lists with LazyColumn: Beyond the Basics',
    date: '2025-09-02',
    readTime: '12 min',
    tags: ['Jetpack Compose', 'Performance', 'LazyColumn'],
    excerpt:
      'LazyColumn is powerful but easy to misuse. Deep dive into keys, item types, stable state, and how to avoid the most common performance pitfalls I see in code reviews.',
    body: `LazyColumn is Compose's answer to RecyclerView, but its declarative nature introduces new performance traps that are easy to overlook.

The most impactful change you can make is providing stable keys. Without keys, Compose cannot efficiently diff list changes and will recompose far more than necessary. Use your item's unique ID, not its index position.

Next, annotate your data classes with @Stable or @Immutable where appropriate. Compose's recomposition is skipped for stable types when their inputs haven't changed. Without this, every parent recomposition cascades down to every list item.

Item type declarations are another lever: if your list contains multiple types, using itemsIndexed with distinct content types allows Compose to recycle composables more effectively.`,
  },
  {
    id: 'kmp-production',
    title: 'Kotlin Multiplatform in Production: 6 Months Later',
    date: '2025-06-20',
    readTime: '15 min',
    tags: ['KMP', 'iOS', 'Android', 'Architecture'],
    excerpt:
      "We shipped FlowCart's SDK with KMP. Shared logic, native UIs, one codebase. This is my honest retrospective on what worked, what didn't, and where KMP stands today.",
    body: `Six months ago we shipped the FlowCart SDK using Kotlin Multiplatform. The promise: write business logic once, consume it natively on Android and iOS. Here's the honest retrospective.

What worked extremely well: networking, serialization, and data layers with Ktor + kotlinx.serialization. The shared ViewModel pattern using a thin expect/actual interface for platform coroutine dispatchers was surprisingly clean.

What required more care: anything touching platform APIs. Date/time handling, file system access, and cryptography each needed careful expect/actual design. Build tooling integration with Xcode was the biggest friction point.

The verdict: KMP is production-ready for shared logic layers. Compose Multiplatform for UI is promising but still maturing. If you have an existing Android team, the ramp-up is minimal.`,
  },
  {
    id: 'viewmodel-2025',
    title: 'Mastering ViewModels in 2025: State, Events & Side Effects',
    date: '2025-04-10',
    readTime: '10 min',
    tags: ['MVVM', 'MVI', 'Architecture', 'Compose'],
    excerpt:
      'The ViewModel pattern has evolved significantly with Compose. A comprehensive look at managing UI state, one-time events, and side effects in a Compose-first world.',
    body: `The ViewModel is more important than ever in Compose — it's the single source of truth for your UI. But the patterns around it have matured significantly since the early Compose days.

UI state should be a single sealed class or data class, exposed as StateFlow. This makes your UI a pure function of state, which Compose loves.

One-time events (navigation, toasts, dialogs) are where most teams struggle. The Channel → SharedFlow pattern is the current consensus: emit events from the ViewModel, collect them in a LaunchedEffect in your composable. Never put one-time events in your UI state.

Side effects should be minimal and contained. Use viewModelScope.launch for fire-and-forget operations, and always handle cancellation gracefully.`,
  },
  {
    id: 'compose-animations',
    title: 'Compose Animations: From Basics to Choreography',
    date: '2025-01-28',
    readTime: '9 min',
    tags: ['Jetpack Compose', 'Animation', 'UI'],
    excerpt:
      'Animations make or break a mobile UI. Walkthrough of animateAsState, AnimatedVisibility, transitions, and building custom choreographed sequences in Compose.',
    body: `Animation in Compose is fundamentally different from the View system — it's declarative and state-driven. Once that clicks, everything becomes intuitive.

Start with animateAsState for simple value animations: color, size, alpha. These are the bread-and-butter and cover 80% of use cases. Use spring() and tween() specs to dial in the feel.

AnimatedVisibility handles enter/exit transitions with sensible defaults. Combine fadeIn() + slideInVertically() for that polished modal feel. Compose handles the timing for you.

For complex choreography, Transition and AnimatedContent let you coordinate multiple animations around a single state change. The updateTransition API is particularly powerful for multi-property animations tied to the same trigger.`,
  },
];
