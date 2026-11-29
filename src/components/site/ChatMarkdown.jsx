'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Copy } from 'lucide-react';
import { useToast } from './Toast';

function CodeBlock({ children }) {
  const toast = useToast();
  // react-markdown gives <pre><code class="language-x">…</code></pre>
  const code = Array.isArray(children) ? children[0] : children;
  const className = (code && code.props && code.props.className) || '';
  const lang = (/language-(\w+)/.exec(className) || [])[1] || 'code';
  const text = String((code && code.props && code.props.children) || '').replace(/\n$/, '');
  const copy = () => navigator.clipboard.writeText(text).then(() => toast('Code copied'), () => toast('Couldn\'t copy'));
  return (
    <div className="codeblock">
      <div className="codeblock-head"><span>{lang}</span><button className="btn btn-ghost btn-sm" onClick={copy}><Copy className="icon" />Copy</button></div>
      <pre>{text}</pre>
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
