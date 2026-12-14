import Logo from './Logo';

const FILES = [
  ['App.jsx', 'Holds the main state: logged-in user, chats, active chat, mode, theme. Sends messages.'],
  ['components/Landing.jsx', 'This page. Sticky top bar and the project documentation.'],
  ['components/AuthModal.jsx', 'Log in and sign up form with the feature summary beside it.'],
  ['components/SideBar.jsx', 'Chat history, new chat, delete chat, theme switch, log out.'],
  ['components/ChatFeed.jsx', 'Shows messages, Markdown, code blocks and the load-older logic.'],
  ['components/ChatBar.jsx', 'The text box, the mode buttons and the send button.'],
  ['utils/storage.js', 'Accounts, session, theme and the separate chat list for each user.'],
  ['utils/cycles.js', 'Picks which 5 question-and-answer pairs are visible.'],
  ['utils/streamClient.js', 'Sends the prompt to FastAPI and reads the streamed reply.'],
];

export default function Landing({ user, theme, onToggleTheme, onLogin, onOpenChat }) {
  return (
    <div className="landing">
      <header className="topbar">
        <div className="topbar-inner">
          <Logo />
          <div className="row">
            <button className="btn-ghost" onClick={onToggleTheme}>
              {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
            {user ? (
              <button className="btn-primary" onClick={onOpenChat}>Back to chat</button>
            ) : (
              <button className="btn-primary" onClick={onLogin}>Log in</button>
            )}
          </div>
        </div>
      </header>

      <main className="docs">
        <section className="docs-hero">
          <h1>How AI Plus Ultra works, from the browser to the model</h1>
          <p>
            A React frontend streams answers from a FastAPI backend that calls Gemini. This page
            explains each part, so you can read the code with a map in hand.
          </p>
        </section>

        <section>
          <h2>The backend</h2>
          <p>
            One endpoint, <code>POST /api/stream</code>, receives <code>{'{ prompt, skill, history }'}</code>, where <code>history</code> is the earlier
            questions and answers of the chat, so the model remembers the conversation.
            It builds a system prompt for the chosen mode, lets Gemini call tools (Wikipedia search
            and live weather from Open-Meteo), and streams the text back as it is produced.
          </p>
          <dl className="plain-list">
            <div><dt>General</dt><dd>Everyday questions and summaries. Temperature 0.7.</dd></div>
            <div><dt>Creative</dt><dd>Stories and drafts. Highest temperature (1.0), so the writing varies more.</dd></div>
            <div><dt>Coding</dt><dd>Writing, fixing and explaining code. Lowest temperature (0.2), for precise answers.</dd></div>
          </dl>
        </section>

        <section>
          <h2>What happens when you press Send</h2>
          <ol>
            <li><code>ChatBar</code> passes the text and the chosen mode up to <code>App</code>.</li>
            <li><code>App</code> adds your message and an empty reply to the active chat, and collects the earlier finished answers as <code>history</code>.</li>
            <li><code>streamClient</code> posts to FastAPI and reads the response with <code>getReader()</code>.</li>
            <li>Every chunk replaces the text of the empty reply, so the answer grows on screen.</li>
            <li>The chat list is saved to <code>localStorage</code> under your own key.</li>
          </ol>
        </section>

        <section>
          <h2>Five question-and-answer pairs at a time</h2>
          <p>
            One <em>cycle</em> is a user message plus its reply. <code>cycles.js</code> shows only the
            newest five. Scroll to the top, or press the button, and five older ones are added while
            the scroll position is kept in place.
          </p>
        </section>

        <section>
          <h2>Accounts and separate chats</h2>
          <p>There is no database. <code>storage.js</code> uses three kinds of keys:</p>
          <dl className="plain-list">
            <div><dt>apu_users</dt><dd>List of registered users.</dd></div>
            <div><dt>apu_session</dt><dd>The logged-in user. Removed on log out, so refresh keeps you signed in.</dd></div>
            <div><dt>apu_chats_&lt;id&gt;</dt><dd>One key per user, which is why two users never see each other's chats.</dd></div>
          </dl>
          <p className="note">
            Passwords are stored as plain text because this is a classroom demo. A real product
            would hash them on a server.
          </p>
        </section>

        <section>
          <h2>Files and what each one does</h2>
          <div className="table-wrap">
            <table>
              <tbody>
                {FILES.map(([file, job]) => (
                  <tr key={file}>
                    <td><code>src/{file}</code></td>
                    <td>{job}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
