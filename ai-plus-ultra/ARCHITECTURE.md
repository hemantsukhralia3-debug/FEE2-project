# DEKU.ai frontend architecture

The frontend is organized by responsibility. `main.jsx` is the application entry point; it loads the global styles and mounts the route switch. Each route page composes feature components rather than owning every concern itself.

## Source layout

```text
src/
├── app/
│   └── App.jsx                    # Route selection: /, /app, /docs
├── pages/
│   ├── LandingPage.jsx            # Public product page
│   ├── DocsPage.jsx               # User and developer documentation
│   └── ChatPage.jsx               # Chat workspace page composition
├── features/
│   └── chat/
│       ├── components/            # Presentational chat UI components
│       │   ├── ChatComposer.jsx
│       │   ├── ChatHeader.jsx
│       │   ├── ChatSidebar.jsx
│       │   ├── CodeBlock.jsx
│       │   ├── MarkdownRenderer.jsx
│       │   ├── MemoryDialog.jsx
│       │   ├── Message.jsx
│       │   ├── MessageList.jsx
│       │   ├── ThinkingIndicator.jsx
│       │   └── WelcomeScreen.jsx
│       ├── constants/
│       │   └── skills.js          # Persona definitions
│       ├── hooks/
│       │   └── useChatWorkspace.js # Chat state, persistence and actions
│       └── utils/
│           └── chat.js            # Chat factories, grouping and history
├── services/
│   └── api/
│       └── chatApi.js             # FastAPI HTTP and streaming contract
├── shared/
│   ├── components/
│   │   ├── Brand.jsx              # DEKU brand mark and wordmark
│   │   └── Icon.jsx               # Shared inline icon set
│   └── utils/
│       ├── ids.js                 # ID generation
│       └── storage.js             # Safe localStorage access
├── styles/
│   ├── chat.css                   # Workspace styles
│   └── site.css                   # Landing and documentation styles
└── main.jsx                       # React bootstrap
```

## Responsibilities and boundaries

- **Pages** handle route-level composition and page metadata. They do not call Gemini directly.
- **Chat components** receive values and callbacks through props. They render UI and do not own the chat lifecycle.
- **`useChatWorkspace`** is the chat feature controller. It owns workspace state, local persistence, request cancellation, conversation actions, health polling and streaming updates.
- **`chatApi.js`** is the only frontend module that knows the backend URL and endpoint paths. Keep API payload and streaming changes here.
- **Shared utilities** handle storage and IDs without depending on React components.
- **Stylesheets** are loaded once by `main.jsx`; individual components do not import global styles.

## API contract

The client calls `GET /health` and `POST /api/stream`. The stream payload remains `{ prompt, skill, history }`, and the response is read as plain-text chunks. The backend implementation is not changed by the frontend refactor.

## Adding a feature

1. Add a feature-specific component under `features/<feature>/components/`.
2. Put reusable stateful behavior in a feature hook under `features/<feature>/hooks/`.
3. Put network operations in `services/`, not inside a page or display component.
4. Keep cross-feature primitives in `shared/` only when they are genuinely reusable.
5. Compose the feature in a page under `pages/`.
