'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { PrismAsync as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneLight, oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Copy } from 'lucide-react';
import { useToast } from './Toast';
import { useTheme } from '../../context/ThemeContext';

// Keep the design system's code block; only the token colours come from the highlighter.
const CODE_STYLE = { background: 'transparent', margin: 0, padding: 'var(--s4)', font: '400 13px/1.6 var(--font-mono)' };

function CodeBlock({ children }) {
  const toast = useToast();
  const { theme } = useTheme();
  // react-markdown gives <pre><code class="language-x">…</code></pre>
  const code = Array.isArray(children) ? children[0] : children;
  const className = (code && code.props && code.props.className) || '';
  const lang = (/language-(\w+)/.exec(className) || [])[1];
  const text = String((code && code.props && code.props.children) || '').replace(/\n$/, '');
  const copy = () => navigator.clipboard.writeText(text).then(() => toast('Code copied'), () => toast('Couldn\'t copy'));
  return (
    <div className="codeblock">
      <div className="codeblock-head"><span>{lang || 'code'}</span><button className="btn btn-ghost btn-sm" onClick={copy}><Copy className="icon" />Copy</button></div>
      {lang ? (
        <SyntaxHighlighter language={lang} style={theme === 'dark' ? oneDark : oneLight} customStyle={CODE_STYLE} codeTagProps={{ style: { font: 'inherit', background: 'transparent' } }} PreTag="pre">
          {text}
        </SyntaxHighlighter>
      ) : (
        <pre>{text}</pre>
      )}
    </div>
  );
}

export default function ChatMarkdown({ text }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ pre: CodeBlock }}>
      {text}
    </ReactMarkdown>
  );
}
