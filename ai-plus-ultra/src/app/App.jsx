import ChatPage from '../pages/ChatPage';
import DocsPage from '../pages/DocsPage';
import LandingPage from '../pages/LandingPage';

/** Lightweight route switch; links use native navigation so deep links work on static hosts. */
export default function App() {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';

  switch (pathname) {
    case '/app':
      return <ChatPage />;
    case '/docs':
      return <DocsPage />;
    case '/':
    default:
      return <LandingPage />;
  }
}
