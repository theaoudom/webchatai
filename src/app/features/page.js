import Link from 'next/link';
import { MessageSquare, Mic, BookOpen, Code, Zap, Lock } from 'lucide-react';

export const metadata = {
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
    description: 'Turn education into play. Access interactive modules like Memory Card Flips, Typing Speed Tests, and Vocabulary Flashcards specifically designed to reinforce learning through gamification.'
  },
  {
    Icon: Code,
    title: 'Developer Mode & Syntax Highlighting',
    description: 'Write, debug, and understand code seamlessly. The chat interface features built-in syntax highlighting for over 40 programming languages, making it the perfect pair-programming companion.'
  },
  {
    Icon: Zap,
    title: 'Lightning Fast Responses',
    description: 'Powered by an optimized backend architecture, DomAI delivers streaming responses in milliseconds, ensuring you never have to wait long for the answers you need.'
  },
  {
    Icon: Lock,
    title: 'Privacy-First Architecture',
    description: 'Your data belongs to you. We implement strict data minimization policies and secure encryption to ensure your chat histories and personal information are never compromised or sold.'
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
