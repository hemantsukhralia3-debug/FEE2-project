import { useState } from 'react';
import Icon from '../../../shared/components/Icon';

export default function CodeBlock({ language, code }) {
  const [copied, setCopied] = useState(false);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      // Clipboard access may be unavailable outside a secure browser context.
    }
  };

  return (
    <div className="code-block">
      <div className="code-top">
        <span className="code-language">{language}</span>
        <button className="code-copy" type="button" onClick={copyCode}>
          <Icon name={copied ? 'check' : 'copy'} size={14} />
          {copied ? 'Copied' : 'Copy code'}
        </button>
      </div>
      <pre><code>{code}</code></pre>
    </div>
  );
}
