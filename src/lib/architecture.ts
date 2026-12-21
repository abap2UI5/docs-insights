export const icons = {
  browser: "M2 4h20v16H2zM2 9h20M6 6.5h.2M9 6.5h.2",
  server: "M3 3h18v7H3zM3 14h18v7H3zM6 6.5h1M6 17.5h1",
  code: "M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18",
  db: "M3 6a9 4 0 1 0 18 0 9 4 0 1 0-18 0M3 6v12a9 4 0 0 0 18 0V6M3 12a9 4 0 0 0 18 0",
  layers: "M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
  choice: "M12 22V10L6 4m0 6V4h6m0 10 8-8m-6 0h6v6",
  cloud: "M7 19a5 5 0 0 1-1-10 7 7 0 0 1 13 1 4.5 4.5 0 0 1-1 9z",
  core: "M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10",
  secure: "M12 2l9 4v5q0 7-9 11Q3 18 3 11V6zM8 12l3 3 5-6",
  speed: "M3 18a10 10 0 1 1 18 0H3zM12 14l5-6M5 11h1M12 5v1M18 11h1",
};
export const views = [
  {
    label: "Overview",
    client: { title: "UI5 frontend", subtitle: "Generic shell", icon: "browser" },
    request: "HTTP request",
    response: "View + model",
    nodes: [
      { title: "HTTP handler", subtitle: "Request routing", icon: "server" },
      { title: "App class", subtitle: "main( )", icon: "code" },
      { title: "Business logic", subtitle: "RAP · BAPI · SQL", icon: "db" },
    ],
    active: 1,
    caption:
      "ABAP builds the view and supplies its data. A shared UI5 frontend renders the screen in the browser.",
    article: 6,
    link: "How it works",
  },
  {
    label: "Roundtrip",
    client: { title: "User action", subtitle: "Press Save", icon: "browser" },
    request: "Draft ID + event + changes",
    response: "UI update",
    nodes: [
      { title: "Framework", subtitle: "Restore state", icon: "server" },
      { title: "App class", subtitle: "Handle Save", icon: "code" },
      { title: "Response", subtitle: "Update draft", icon: "layers" },
    ],
    active: 0,
    caption:
      "A click bound to a backend event sends the changes to ABAP. The framework calls main( ) and returns updated data or a new view.",
    article: 7,
    link: "Follow one click",
  },
  {
    label: "App state",
    client: { title: "Browser", subtitle: "Draft ID", icon: "browser" },
    request: "ID + event",
    response: "Result + ID",
    nodes: [
      { title: "Load draft", subtitle: "Read app data", icon: "db" },
      { title: "App instance", subtitle: "main( )", icon: "code" },
      { title: "Save draft", subtitle: "Serialize state", icon: "db" },
    ],
    active: 2,
    caption:
      "In the default stateless mode, the framework saves the app instance between requests. This technical state is separate from a RAP business draft.",
    article: 11,
    link: "Explore app state",
  },
] as const;
export const topics = [
  {
    icon: "layers",
    question: "How does it work?",
    subtitle: "View generation, events and app state",
    answer:
      "A generic UI5 shell renders a view built in ABAP. The app handles backend events in main( ). For a data-only change, the framework can update the model while keeping the view.",
    articles: [6, 7, 10, 11],
  },
  {
    icon: "choice",
    question: "When should I use it?",
    subtitle: "RAP, Fiori elements and UI5 freestyle",
    answer:
      "For a standard object page, start with Fiori elements. Consider abap2UI5 for custom screens built by an ABAP team. If work must continue offline, evaluate a client-side approach.",
    articles: [36, 37],
  },
  {
    icon: "cloud",
    question: "Where can I run it?",
    subtitle: "On-stack, side-by-side and ABAP Cloud",
    answer:
      "Start with the system that owns the business data. Compare local API access with the remote calls, connectivity and identity setup needed for a separate system.",
    articles: [31, 34, 35],
  },
  {
    icon: "core",
    question: "Is it Clean Core ready?",
    subtitle: "Released APIs and extension boundaries",
    answer:
      "Review the APIs your application calls. Framework compatibility alone cannot establish that a custom extension meets your Clean Core requirements.",
    articles: [32, 33],
  },
  {
    icon: "secure",
    question: "How do I secure it?",
    subtitle: "App access, authorizations and input",
    answer:
      "Review who can launch the app and who may read or change each business object. Validate incoming values and check permissions on the server for each action.",
    articles: [25, 38, 39],
  },
  {
    icon: "speed",
    question: "How does it scale?",
    subtitle: "Latency, sizing and operations",
    answer:
      "Measure roundtrip duration and request rate under representative load. Include serialized app size and draft retention when estimating database storage.",
    articles: [26, 40, 41],
  },
] as const;
