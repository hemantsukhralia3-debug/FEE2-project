import { useEffect, useState } from 'react';

function DocBrand() {
  return <a className="site-brand" href="/" aria-label="DEKU.ai home"><span className="site-brand-mark" aria-hidden="true"><svg viewBox="0 0 40 40" fill="none"><path d="M8 6.5h12.2c8.1 0 13.3 5 13.3 13.5s-5.2 13.5-13.3 13.5H8V6.5Z" stroke="currentColor" strokeWidth="3.1" strokeLinejoin="round"/><path d="M8.5 13.2h9.2c4.1 0 6.8 2.4 6.8 6.8s-2.7 6.8-6.8 6.8H8.5" stroke="currentColor" strokeWidth="3.1" strokeLinecap="round"/><path d="m18 13.5 5.2 6.5-5.2 6.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg></span><span>DEKU<span className="brand-dot">.ai</span></span></a>;
}

function CopyCode({ children, language = 'powershell' }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(String(children ?? ''));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1300);
    } catch { /* Clipboard access may be unavailable. */ }
  };
  return <div className="docs-code"><div className="docs-code-head"><span>{language}</span><button type="button" onClick={copy}>{copied ? 'Copied' : 'Copy'}</button></div><pre><code>{children}</code></pre></div>;
}

function DocSection({ id, number, title, intro, children }) {
  return <section className="docs-section" id={id}><div className="docs-section-heading"><span>{number}</span><div><h2>{title}</h2>{intro && <p>{intro}</p>}</div></div><div className="docs-section-content">{children}</div></section>;
}

export default function DocsPage() {
  useEffect(() => {
    document.title = 'Documentation — DEKU.ai';
    document.documentElement.dataset.theme = 'dark';
  }, []);

  return (
    <div className="docs-shell">
      <header className="docs-topbar"><div className="docs-topbar-inner"><DocBrand /><div className="docs-breadcrumb"><span>DEKU.ai</span><i>/</i><strong>Documentation</strong></div><a className="site-nav-cta" href="/app">Open workspace <span>↗</span></a></div></header>
      <div className="docs-layout">
        <aside className="docs-sidebar"><p className="docs-side-label">GETTING STARTED</p><a href="#overview">Overview</a><a href="#requirements">Requirements</a><a href="#install">Installation</a><a href="#run">Run DEKU locally</a><p className="docs-side-label">USING DEKU</p><a href="#personas">Personas</a><a href="#features">Workspace features</a><a href="#memory">Local memory & history</a><p className="docs-side-label">DEVELOPER REFERENCE</p><a href="#configuration">Configuration</a><a href="#api">API reference</a><a href="#troubleshooting">Troubleshooting</a><a href="#privacy">Data & privacy</a><div className="docs-sidebar-bottom"><span>Have the project open?</span><a href="/app">Go to workspace ↗</a></div></aside>

        <main className="docs-main">
          <div className="docs-hero"><div className="docs-eyebrow"><span /> DEKU.AI DOCUMENTATION</div><h1>Build a little clarity<br /><span>into your workflow.</span></h1><p>Everything you need to install, configure and use DEKU.ai, from your first local run to the streaming API contract.</p><div className="docs-meta"><span>PROJECT GUIDE</span><i /> <span>REACT + VITE</span><i /> <span>FASTAPI + GEMINI</span></div></div>

          <DocSection id="overview" number="01" title="Overview" intro="DEKU.ai is a locally run AI chat workspace with a React frontend and a FastAPI backend connected to Google Gemini.">
            <p>The frontend provides the chat interface, conversation history, assistant modes, editable local memory and theme controls. The backend receives prompts, attaches the selected persona and streams Gemini output back to the browser.</p>
            <div className="docs-callout docs-callout-note"><strong>Good to know</strong><p>DEKU.ai is a starter application, not a hosted multi-user service. The supplied backend does not implement authentication, user accounts or server-side conversation storage.</p></div>
            <div className="docs-fact-grid"><div><span>FRONTEND</span><strong>React 18 + Vite</strong></div><div><span>BACKEND</span><strong>FastAPI + Uvicorn</strong></div><div><span>MODEL PROVIDER</span><strong>Google Gemini</strong></div></div>
          </DocSection>

          <DocSection id="requirements" number="02" title="Requirements" intro="Install these tools before setting up the project.">
            <ul className="docs-list"><li><strong>Python 3.10 or newer</strong> for the FastAPI service and its dependencies.</li><li><strong>Node.js 18 or newer</strong> and npm for the React/Vite frontend.</li><li><strong>A Google Gemini API key</strong> configured on the backend.</li><li>An internet connection for Gemini requests and the General persona’s weather/Wikipedia tools.</li></ul>
            <p>From the project root, the relevant folders are:</p><CopyCode language="text">DEKU-ai-project/&#10;├── backend/&#10;│   └── ai_agent_service/&#10;└── frontend/&#10;    └── ai-plus-ultra/</CopyCode>
          </DocSection>

          <DocSection id="install" number="03" title="Install the backend" intro="These commands are written for Windows PowerShell. Use the activation alternative below for macOS or Linux.">
            <p>Open PowerShell in <code>backend\ai_agent_service</code>, then create a virtual environment:</p>
            <CopyCode>{'py -m venv .venv\n.\\.venv\\Scripts\\python.exe -m pip install --upgrade pip\n.\\.venv\\Scripts\\python.exe -m pip install -r requirements.txt'}</CopyCode>
            <p>Copy the example environment file and edit it:</p>
            <CopyCode>{'Copy-Item .env.example .env\nnotepad .env'}</CopyCode>
            <p>Put your own Gemini key in <code>.env</code>:</p>
            <CopyCode language="dotenv">GEMINI_API_KEY=your_gemini_api_key_here&#10;GEMINI_MODEL_NAME=gemini-2.5-flash&#10;CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173</CopyCode>
            <div className="docs-callout docs-callout-warning"><strong>Keep your API key private</strong><p>Do not commit your <code>.env</code> file or put the key in frontend code. The browser should call your backend; the backend holds the Gemini credential.</p></div>
            <p>On macOS or Linux, create and activate the virtual environment with:</p>
            <CopyCode language="bash">python3 -m venv .venv&#10;source .venv/bin/activate&#10;pip install -r requirements.txt&#10;cp .env.example .env</CopyCode>
          </DocSection>

          <DocSection id="run" number="04" title="Run DEKU locally" intro="Keep the backend terminal open, then start the frontend in a second terminal.">
            <h3>Start the backend (PowerShell)</h3>
            <p>Run from <code>backend\ai_agent_service</code>:</p>
            <CopyCode>{'.\\.venv\\Scripts\\python.exe -m uvicorn main:app --reload --port 8000'}</CopyCode>
            <p>Using <code>python -m uvicorn</code> avoids the common Windows error where PowerShell cannot find a standalone <code>uvicorn</code> command.</p>
            <h3>Start the frontend</h3>
            <p>Open a second terminal in <code>frontend\ai-plus-ultra</code>:</p>
            <CopyCode>{'npm install\nnpm run dev'}</CopyCode>
            <p>Open the local URL printed by Vite, normally <code>http://localhost:5173</code>. The chat workspace is available at <code>/app</code>, the landing page at <code>/</code>, and this guide at <code>/docs</code>.</p>
            <h3>Build for production</h3>
            <CopyCode language="bash">npm run build&#10;npm run preview</CopyCode>
          </DocSection>

          <DocSection id="personas" number="05" title="Personas" intro="The selected mode is sent with each request in the `skill` field.">
            <div className="docs-persona-list"><div><span className="persona-number">01</span><div><h3>General</h3><p>Versatile everyday assistant. The backend gives this persona access to the weather and Wikipedia tools.</p></div><code>general</code></div><div><span className="persona-number">02</span><div><h3>Creative Writing</h3><p>Configured for imaginative writing, vivid imagery, metaphors and engaging pacing.</p></div><code>creative_writer</code></div><div><span className="persona-number">03</span><div><h3>Coding</h3><p>Configured for software engineering help, clean code, debugging and concise technical explanations.</p></div><code>coding_assistant</code></div></div>
            <p>The selected persona applies to the next message you send. Existing conversation messages are included as history so a follow-up can retain context.</p>
          </DocSection>

          <DocSection id="features" number="06" title="Workspace features" intro="A short guide to the controls in the chat interface.">
            <div className="docs-feature-rows"><div><strong>Conversation history</strong><p>Start a new thread, search chat titles, select a previous chat or delete one from the sidebar.</p></div><div><strong>Streaming responses</strong><p>Assistant text appears as the backend receives Gemini output. Use Stop to abort an in-progress browser request.</p></div><div><strong>Copy and regenerate</strong><p>Copy assistant output, or regenerate from the latest user message in the current conversation.</p></div><div><strong>Markdown and code</strong><p>Assistant responses render Markdown, tables and code blocks. Code blocks include a copy control.</p></div><div><strong>Theme</strong><p>Switch between dark and light themes using the theme control in the sidebar.</p></div><div><strong>Connection indicator</strong><p>The workspace checks <code>/health</code> periodically and displays whether the API is reachable.</p></div></div>
          </DocSection>

          <DocSection id="memory" number="07" title="Local memory & history" intro="These features are stored in the browser, not in a DEKU account.">
            <p>Conversation history and the editable personal-memory note are saved in <code>localStorage</code>. The frontend also reads the older <code>apu-*</code> keys once as a migration fallback and then writes to the <code>deku-*</code> keys.</p>
            <div className="docs-key-table"><div><code>deku-chats</code><span>Saved conversation threads and messages</span></div><div><code>deku-active</code><span>Currently selected conversation ID</span></div><div><code>deku-memory</code><span>Editable personal context note</span></div><div><code>deku-theme</code><span>Selected dark or light theme</span></div></div>
            <p>When you send a prompt, the saved memory note is prepended to the request history as context. It is not a separate server-side profile. Clearing the browser’s site data can remove this information.</p>
          </DocSection>

          <DocSection id="configuration" number="08" title="Configuration" intro="The frontend uses one base URL to reach your FastAPI service.">
            <p>Copy the frontend <code>.env.example</code> to <code>.env</code> only when your backend is not at the default address:</p>
            <CopyCode language="dotenv">VITE_API_URL=http://127.0.0.1:8000</CopyCode>
            <p>Do not append <code>/api/stream</code>; the frontend adds the endpoint path itself. For a deployed setup, update <code>CORS_ORIGINS</code> in the backend environment to include the exact frontend origin.</p>
            <p>Backend model selection is controlled by <code>GEMINI_MODEL_NAME</code>. If it is omitted, the backend defaults to <code>gemini-2.5-flash</code>.</p>
          </DocSection>

          <DocSection id="api" number="09" title="API reference" intro="The frontend currently uses three backend routes/behaviors.">
            <div className="api-endpoint"><span className="api-method">GET</span><code>/</code><span>Basic service identity response.</span></div>
            <div className="api-endpoint"><span className="api-method">GET</span><code>/health</code><span>Health check used by the workspace connection indicator.</span></div>
            <div className="api-endpoint"><span className="api-method api-post">POST</span><code>/api/stream</code><span>Accepts a chat request and streams plain-text response chunks.</span></div>
            <h3>Request body</h3>
            <CopyCode language="json">{'{\n  "prompt": "Explain recursion with a simple example.",\n  "skill": "general",\n  "history": [\n    { "role": "user", "content": "What is a function?" },\n    { "role": "assistant", "content": "A reusable block of code." }\n  ]\n}'}</CopyCode>
            <h3>Request fields</h3>
            <div className="docs-key-table"><div><code>prompt</code><span>Required string containing the current user message.</span></div><div><code>skill</code><span>Optional persona key: general, creative_writer or coding_assistant. Defaults to general.</span></div><div><code>history</code><span>Optional array of earlier user/assistant messages. Defaults to an empty array.</span></div></div>
            <p>Successful responses use <code>text/plain</code> and are streamed as text chunks. Errors generated inside the stream may be appended as a bracketed <code>[AI Error: ...]</code> or <code>[Stream Error: ...]</code> message for the frontend to detect.</p>
          </DocSection>

          <DocSection id="troubleshooting" number="10" title="Troubleshooting" intro="Start with the message shown in your terminal or the workspace connection indicator.">
            <div className="troubleshoot-item"><h3>PowerShell says `uvicorn` is not recognized</h3><p>Install dependencies in the project virtual environment, then invoke Uvicorn through that environment’s Python executable:</p><CopyCode>{'.\\.venv\\Scripts\\python.exe -m pip install -r requirements.txt\n.\\.venv\\Scripts\\python.exe -m uvicorn main:app --reload --port 8000'}</CopyCode></div>
            <div className="troubleshoot-item"><h3>Gemini is not set up</h3><p>Confirm that <code>backend/ai_agent_service/.env</code> exists and contains a valid <code>GEMINI_API_KEY</code>. Restart the backend after editing it.</p></div>
            <div className="troubleshoot-item"><h3>The workspace says API unavailable</h3><p>Make sure the backend is still running on port 8000 and that <code>http://127.0.0.1:8000/health</code> opens in your browser. Check <code>VITE_API_URL</code> if you changed the backend address.</p></div>
            <div className="troubleshoot-item"><h3>Browser reports a CORS error</h3><p>Add the exact origin shown in the browser address bar to the backend <code>CORS_ORIGINS</code> list, separated by commas, then restart FastAPI.</p></div>
            <div className="troubleshoot-item"><h3>Frontend dependencies fail to install</h3><p>Check that Node.js 18+ and npm are installed. Run <code>npm install</code> from <code>frontend/ai-plus-ultra</code>, not from the project root.</p></div>
          </DocSection>

          <DocSection id="privacy" number="11" title="Data & privacy notes" intro="Understand where data is stored and which services receive it.">
            <ul className="docs-list"><li><strong>Local browser storage:</strong> chat history, selected chat, theme and editable memory are stored in localStorage on this browser.</li><li><strong>Backend:</strong> prompts and relevant conversation history are sent to the FastAPI service you configured.</li><li><strong>Gemini:</strong> the backend sends the prompt and history to Google Gemini using the API key configured on the server.</li><li><strong>No account system:</strong> this codebase does not implement login, user accounts, cloud sync, server-side chat storage or per-user access control.</li><li><strong>Production readiness:</strong> before public deployment, add authentication/authorization, rate limiting, HTTPS, secure secret handling, abuse controls and a data-retention policy.</li></ul>
          </DocSection>

          <div className="docs-bottom-cta"><div><p className="site-overline">READY TO TRY IT?</p><h2>Take the docs for a spin.</h2><p>Start the local services and open your workspace.</p></div><a className="site-button site-button-primary" href="/app">Open workspace <span>↗</span></a></div>
          <footer className="docs-footer"><DocBrand /><span>DEKU.ai · Project documentation</span><a href="/">Back to home ↑</a></footer>
        </main>
      </div>
    </div>
  );
}
