import type { ServiceCategory } from "./types";

export const mobile: ServiceCategory = {
  slug: "mobile-app-development",
  name: "Mobile App Development",
  tagline: "Native-quality apps for every screen",
  description:
    "We design, build and release mobile apps that feel right on the device and hold up at scale. Our engineers handle the full path from architecture to store approval and long-term maintenance.",
  services: [
    {
      slug: "android-app-development",
      name: "Android App Development",
      short:
        "Native Android apps in Kotlin that run well across thousands of device models and OS versions.",
      headline: "Android apps that run everywhere",
      intro:
        "We build native Android applications with Kotlin and Jetpack Compose, following Material Design and current platform guidance. Fragmentation is the defining challenge of the platform, so device testing, battery behaviour and background work get as much attention as the interface.",
      problems: [
        {
          title: "Crashes on devices you never tested",
          body: "A flagship phone works fine while a three-year-old mid-range model fails. Fragmentation hides defects until reviews arrive.",
        },
        {
          title: "Battery and background limits",
          body: "Aggressive manufacturer power management kills sync and notifications. Users blame the app, not the phone.",
        },
        {
          title: "Legacy code stuck on old patterns",
          body: "Java codebases with XML layouts and large activities slow every change and make hiring harder.",
        },
        {
          title: "Play Store friction",
          body: "Policy rejections, target API deadlines and data-safety declarations delay releases and surprise teams unfamiliar with them.",
        },
      ],
      capabilities: [
        "Kotlin and Jetpack Compose apps",
        "Material 3 interface design",
        "Background work and notifications",
        "Biometric and secure storage",
        "Play Console release management",
        "Java to Kotlin migration",
      ],
      features: [
        {
          title: "Wide device coverage",
          body: "We test on a physical and cloud device matrix chosen from your own analytics, covering low-memory and older Android versions.",
        },
        {
          title: "Modern architecture",
          body: "Kotlin, Compose, coroutines and a clean module structure keep the codebase testable and quick to extend.",
        },
        {
          title: "Reliable background behaviour",
          body: "WorkManager, foreground services and FCM are configured for real-world OEM restrictions, not only for the emulator.",
        },
        {
          title: "Store-ready from the start",
          body: "We handle signing, Play App Signing, staged rollouts and policy compliance so approvals are routine.",
        },
      ],
      process: [
        {
          title: "Define the device and OS targets",
          body: "We examine your user base and market to set minimum API level, device classes and form factors such as tablets and foldables.",
        },
        {
          title: "Design with Material 3",
          body: "We design adaptive layouts and navigation that follow Android conventions, including back behaviour and edge-to-edge display.",
        },
        {
          title: "Build in Kotlin and Compose",
          body: "We implement features in modules with unit and UI tests, and run CI builds on every merge to catch regressions.",
        },
        {
          title: "Test on real hardware",
          body: "Firebase Test Lab and a physical device shelf expose performance, memory and OEM-specific issues before release.",
        },
        {
          title: "Staged rollout and monitoring",
          body: "We release to 1 percent, then widen, watching crash-free rate and ANRs in Crashlytics and Play vitals.",
        },
      ],
      tech: [
        "Kotlin",
        "Jetpack Compose",
        "Coroutines and Flow",
        "Hilt",
        "Room",
        "Retrofit",
        "Firebase",
        "Google Play Billing",
        "Gradle",
        "Android Studio",
      ],
      stats: [
        { value: "99.7%", label: "Crash-free sessions in production" },
        { value: "4.6", label: "Average Play Store rating of delivered apps" },
        { value: "-35%", label: "APK size after build optimisation" },
      ],
      faqs: [
        {
          q: "Should we go native Android or cross-platform?",
          a: "Native is the better choice for heavy hardware use, complex animations or an Android-first audience. If you need both platforms on one budget with standard UI, we will recommend a cross-platform approach instead.",
        },
        {
          q: "Which Android versions do you support?",
          a: "We set the minimum from your analytics, typically covering about 95 percent of active devices. Each new Android release is tested and adopted on a schedule to keep Play compliance.",
        },
        {
          q: "Can you take over our Java app?",
          a: "Yes. We stabilise it first, add tests around critical paths, and then migrate to Kotlin and Compose screen by screen, without a freeze on feature work.",
        },
        {
          q: "Do you handle Google Play submission?",
          a: "Yes. We prepare listings, data-safety forms, privacy documentation, signing and staged rollouts, and we deal with review feedback if the app is flagged.",
        },
      ],
    },
    {
      slug: "ios-app-development",
      name: "iOS App Development",
      short:
        "Polished native iPhone and iPad apps in Swift that meet Apple's design standards and pass review.",
      headline: "iOS apps with Apple-grade polish",
      intro:
        "We build native iOS apps with Swift and SwiftUI, using platform frameworks such as StoreKit, HealthKit, WidgetKit and Core Data where they add value. Our designers and engineers sweat the details Apple users notice: motion, haptics, accessibility and speed.",
      problems: [
        {
          title: "App Review rejections",
          body: "Guideline 3.1.1 payments, privacy manifests and sign-in rules trip up teams new to the process, costing days per cycle.",
        },
        {
          title: "Interface that feels foreign",
          body: "Custom navigation and non-standard gestures confuse iPhone users and hurt retention against well-made native apps.",
        },
        {
          title: "Slow launch and janky scrolling",
          body: "Heavy work on the main thread and large images make the app hitch, which iOS users notice immediately.",
        },
        {
          title: "Annual OS changes breaking things",
          body: "Each September brings new SDK requirements, deprecations and device sizes, which an unmaintained app handles badly.",
        },
      ],
      capabilities: [
        "Swift and SwiftUI development",
        "StoreKit subscriptions and purchases",
        "Widgets, Live Activities, App Clips",
        "HealthKit and sensor integration",
        "Apple Pay and secure authentication",
        "TestFlight and App Store release",
      ],
      features: [
        {
          title: "Idiomatic Apple experience",
          body: "We follow Human Interface Guidelines, support Dynamic Type and VoiceOver, and use system components so the app feels native.",
        },
        {
          title: "Smooth at 120 Hz",
          body: "Instruments profiling, lazy loading and structured concurrency keep launches fast and scrolling free from dropped frames.",
        },
        {
          title: "Ecosystem integration",
          body: "Widgets, Siri shortcuts, Apple Watch and notifications extend the app beyond its icon where users benefit.",
        },
        {
          title: "App Review handled",
          body: "We audit against guidelines before submission, handle privacy manifests and respond to any reviewer questions quickly.",
        },
      ],
      process: [
        {
          title: "Plan platform fit",
          body: "We decide the iOS version floor, device families and which Apple frameworks make the product better rather than just different.",
        },
        {
          title: "Design in the HIG",
          body: "We prototype in SwiftUI and Figma, testing navigation, accessibility sizes and dark mode on actual devices.",
        },
        {
          title: "Build with Swift packages",
          body: "We organise the app into modules with async/await networking, unit tests and snapshot tests, shipping TestFlight builds weekly.",
        },
        {
          title: "Profile and harden",
          body: "We run Instruments for time, memory and energy, and test on older iPhones and under poor network conditions.",
        },
        {
          title: "Submit and support",
          body: "We prepare metadata, screenshots and privacy labels, submit for review and plan for the next iOS release cycle.",
        },
      ],
      tech: [
        "Swift",
        "SwiftUI",
        "Combine",
        "Core Data",
        "SwiftData",
        "StoreKit 2",
        "WidgetKit",
        "Xcode Cloud",
        "TestFlight",
        "Firebase",
      ],
      stats: [
        { value: "4.8", label: "Average App Store rating of delivered apps" },
        { value: "< 1.5 s", label: "Cold launch time on a three-year-old iPhone" },
        { value: "96%", label: "App Review approvals on first submission" },
      ],
      faqs: [
        {
          q: "SwiftUI or UIKit?",
          a: "SwiftUI for new work, because it is faster to build and keeps pace with the platform. We drop to UIKit where a complex custom control or older OS target requires it, and the two interoperate cleanly.",
        },
        {
          q: "Will the app be rejected by Apple?",
          a: "We review against current guidelines before every submission, which removes most causes. If a rejection happens, we respond the same day with a fix or a clear explanation.",
        },
        {
          q: "Can you add subscriptions and in-app purchases?",
          a: "Yes. We implement StoreKit 2, server-side receipt validation and entitlement logic, along with paywall experiments, trials and restore flows that meet Apple's rules.",
        },
        {
          q: "Do you support iPad and Apple Watch?",
          a: "Yes. We design adaptive layouts for iPad and can add a Watch companion or widgets when they serve a real use case, rather than as extra scope for its own sake.",
        },
      ],
    },
    {
      slug: "cross-platform-app-development",
      name: "Cross-Platform App Development",
      short:
        "One codebase for iOS and Android with near-native performance, built to ship on both stores together.",
      headline: "Two platforms, one shared codebase",
      intro:
        "For products that need to reach iPhone and Android users without doubling the team, we build with Flutter or React Native. We pick the framework on your team, product and performance needs, and drop to native modules when the platform demands it.",
      problems: [
        {
          title: "Two teams, two roadmaps",
          body: "Separate iOS and Android builds ship features weeks apart, drift in behaviour and double the cost of every change.",
        },
        {
          title: "Cross-platform apps that feel off",
          body: "Poorly built hybrid apps stutter and ignore platform conventions. Users notice and reviews say so.",
        },
        {
          title: "Framework choice paralysis",
          body: "Flutter, React Native and Kotlin Multiplatform each have clear strengths, and a wrong pick is costly to reverse.",
        },
        {
          title: "Native features blocking progress",
          body: "Bluetooth, background location or payments need platform code, and teams without native skills get stuck.",
        },
      ],
      capabilities: [
        "Flutter app development",
        "React Native and Expo builds",
        "Native module bridging",
        "Shared design system across platforms",
        "Over-the-air update pipelines",
        "Automated multi-store release",
      ],
      features: [
        {
          title: "Framework matched to your team",
          body: "If you have web engineers, React Native reuses their skills; if you want pixel-perfect custom UI, Flutter often wins. We explain the choice.",
        },
        {
          title: "Native where it counts",
          body: "Camera, Bluetooth, background tasks and payments use real platform APIs through well-tested native modules.",
        },
        {
          title: "One release, two stores",
          body: "Shared logic and a single CI pipeline ship to the App Store and Google Play together, with OTA fixes for urgent issues.",
        },
        {
          title: "Cost cut without corner-cutting",
          body: "Typically 30 to 40 percent less than two native builds, with performance budgets and device testing to keep quality equal.",
        },
      ],
      process: [
        {
          title: "Choose the framework deliberately",
          body: "We build a short spike of your riskiest feature in each candidate, then compare performance, effort and maintainability.",
        },
        {
          title: "Define the shared architecture",
          body: "We set state management, navigation, networking and theming, plus clear boundaries for platform-specific code.",
        },
        {
          title: "Build with platform-aware UI",
          body: "Components adapt to iOS and Android conventions where it matters, such as navigation, pickers and haptics.",
        },
        {
          title: "Test on both platforms continuously",
          body: "We run automated integration tests with Maestro and Detox, plus a manual device pass before every release.",
        },
        {
          title: "Release and iterate",
          body: "Fastlane and CI submit to both stores, and we use staged rollouts and OTA updates for rapid, low-risk iteration.",
        },
      ],
      tech: [
        "Flutter",
        "Dart",
        "React Native",
        "Expo",
        "TypeScript",
        "Kotlin Multiplatform",
        "Firebase",
        "Fastlane",
        "Maestro",
        "RevenueCat",
      ],
      stats: [
        { value: "-38%", label: "Build cost versus two native apps" },
        { value: "92%", label: "Code shared between iOS and Android" },
        { value: "60 fps", label: "Sustained frame rate on mid-range devices" },
      ],
      faqs: [
        {
          q: "Flutter or React Native?",
          a: "Flutter gives tight control over rendering and a consistent look across devices. React Native fits teams already working in React and TypeScript and integrates well with existing web code. We decide after a short spike, not by preference.",
        },
        {
          q: "Is performance as good as native?",
          a: "For most business and consumer apps, users cannot tell the difference. For games, heavy AR or intense real-time graphics, we recommend native, and we will say so during scoping.",
        },
        {
          q: "Can we use device features like Bluetooth or NFC?",
          a: "Yes. Both frameworks reach them through plugins or custom native modules, which we write in Swift and Kotlin when a plugin is unreliable or missing.",
        },
        {
          q: "What if we later want to go fully native?",
          a: "Because we keep business logic and API layers separate from the UI, parts can be reimplemented natively over time. It is a migration of screens, not a rewrite of the product.",
        },
      ],
    },
  ],
};
