import Link from 'next/link';
import { MessageSquare, Mic, BookOpen, Code, Zap, Lock } from 'lucide-react';

export const metadata = {
  alternates: { canonical: '/features' },
  title: 'Features - Explore DomAI Capabilities',
  description: 'A deep dive into the powerful features that make DomAI the ultimate AI assistant and learning platform.',
};

const features = [
  {
    Icon: MessageSquare,
    title: 'Advanced Conversational AI',
    description: 'Engage in natural, free-flowing conversations. Our underlying Large Language Models are tuned for context retention, allowing the AI to remember the nuances of your discussion across long chat sessions.'
  },
  {
    Icon: Mic,
    title: 'Voice Recognition & Synthesis',
    description: 'Interact entirely hands-free. Use your microphone to speak your prompts natively, and have DomAI read responses back to you with high-quality, natural-sounding Text-to-Speech (TTS) integration.'
  },
  {
    Icon: BookOpen,
    title: 'Gamified Learning Hub',
    description: 'Turn your breaks into play. Six quick browser games, including Memory Card Flip, Typing Rush, Word Weave, and classics like Connect Four against the AI, keep your mind sharp between tasks.'
  },
  {
    Icon: Code,
    title: 'Developer Mode & Syntax Highlighting',
    description: 'Write, debug, and understand code seamlessly. The chat interface features built-in syntax highlighting for over 40 programming languages, making it the perfect pair-programming companion.'
  },
  {
    Icon: Zap,
    title: 'Lightning Fast Responses',
    description: 'Choose the model that fits the moment, from the fast Dom Flash to the more thorough Dom Pro. If one model is busy, DomAI automatically switches to a backup so you still get an answer.'
  },
  {
    Icon: Lock,
    title: 'Privacy-First Architecture',
    description: 'Your data belongs to you. There is no account to create, your chat history is saved only in your browser, and you can delete it at any time. We never sell your personal information.'
  }
];

export default function FeaturesPage() {
  return (
    <div className="container page">
      <div className="page-head">
        <p className="eyebrow">Features</p>
        <h1>Powerful Features Built for You</h1>
        <p className="lead">Discover the comprehensive suite of tools and capabilities that set DomAI apart as your all-in-one digital assistant.</p>
      </div>
      <div className="grid g3" style={{ gap: 32 }}>
        {features.map(({ Icon, title, description }) => (
          <div className="feature" key={title}><Icon className="icon" /><h3>{title}</h3><p>{description}</p></div>
        ))}
      </div>
      <div className="panel-soft glow" style={{ textAlign: 'center', padding: '56px 24px', marginTop: 64 }}>
        <h2>Experience the Difference</h2>
        <p className="muted" style={{ margin: '10px auto 24px', maxWidth: '56ch' }}>Stop juggling multiple tools for writing, coding, and learning. Get access to all these features today in one unified platform.</p>
        <div className="hstack gap3" style={{ justifyContent: 'center' }}>
          <Link className="btn btn-primary" href="/chat">Start Chatting</Link>
          <Link className="btn btn-secondary" href="/games">Explore Games</Link>
        </div>
      </div>
    </div>
  );
}
