import ReactMarkdown from 'react-markdown';
import CodeBlock from './CodeBlock';

export default function MarkdownRenderer({ content }) {
  return (
    <ReactMarkdown components={{
      code({ className, children, ...props }) {
        const match = /language-([\w+-]+)/.exec(className || '');
        const source = String(children);
        if (!match && !source.includes('\n')) {
          return <code className="inline-code" {...props}>{children}</code>;
        }
        return <CodeBlock language={match?.[1] || 'text'} code={source.replace(/\n$/, '')} />;
      },
      a({ href, children, ...props }) {
        return <a href={href} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>;
      },
      table({ children, ...props }) {
        return <div className="table-scroll"><table {...props}>{children}</table></div>;
      },
    }}>{content}</ReactMarkdown>
  );
}
