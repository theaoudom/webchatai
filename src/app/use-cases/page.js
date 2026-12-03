import Link from 'next/link';
import { Check, Code2, GraduationCap, PenLine, TrendingUp } from 'lucide-react';

export const metadata = {
  alternates: { canonical: '/use-cases' },
  title: 'Use Cases - How to Use DomAI',
  description: 'Discover the diverse ways you can use DomAI for work, education, coding, and creative projects.',
};

const useCases = [
  {
    title: 'For Developers & Engineers',
    Icon: Code2,
    description: 'Accelerate your software development workflow with intelligent AI assistance.',
    benefits: [
      'Code Generation: Instantly generate boilerplate code or complex functions in JavaScript, Python, React, and more.',
      'Debugging: Paste error messages and code snippets to get detailed explanations of bugs and how to fix them.',
      'Code Refactoring: Improve code quality, optimize performance, and ensure best practices are met.',
      'Documentation: Automatically generate clear and comprehensive documentation for your codebase.'
    ]
  },
  {
    title: 'For Students & Educators',
    Icon: GraduationCap,
    description: 'Transform the learning experience with personalized, AI-driven educational tools.',
    benefits: [
      'Homework Help: Get step-by-step explanations for complex math problems, science concepts, and history essays.',
      'Brain Breaks: Recharge with quick word, typing and memory games between study sessions.',
      'Language Practice: Converse with the AI in different languages to improve grammar, vocabulary, and fluency.',
      'Lesson Planning: Educators can generate lesson outlines, quiz questions, and study guides in seconds.'
    ]
  },
  {
    title: 'For Writers & Content Creators',
    Icon: PenLine,
    description: 'Overcome writer\'s block and produce high-quality content faster than ever.',
    benefits: [
      'Brainstorming: Generate hundreds of ideas for blog posts, YouTube videos, or social media campaigns.',
      'Drafting: Write articles, essays, and creative stories with AI assistance to speed up the drafting process.',
      'Copywriting: Create compelling marketing copy, ad descriptions, and email newsletters optimized for conversion.',
      'Editing & Proofreading: Ensure your text is grammatically correct, concise, and matches your desired tone.'
    ]
  },
  {
    title: 'For Business Professionals',
    Icon: TrendingUp,
    description: 'Boost productivity and streamline daily operational tasks in the workplace.',
    benefits: [
      'Email Drafting: Quickly draft professional emails for client outreach, internal communications, or customer support.',
      'Data Summarization: Condense long reports, meeting transcripts, and articles into actionable bullet points.',
      'Strategy Planning: Brainstorm business strategies, conduct basic market research, and structure project plans.',
      'Presentation Prep: Outline slide decks and generate talking points for your next big presentation.'
    ]
  }
];

export default function UseCasesPage() {
  return (
    <div className="container page">
      <div className="page-head">
        <p className="eyebrow">Use cases</p>
        <h1>DomAI Use Cases</h1>
        <p className="lead">From writing code to drafting essays, discover how our conversational AI and interactive tools can supercharge your daily workflow and transform the way you learn.</p>
      </div>
      <div className="grid g2" style={{ gap: 24 }}>
        {useCases.map(({ title, Icon, description, benefits }) => (
          <div className="card" key={title}>
            <div className="row-ico" style={{ background: 'var(--surface-2)', color: 'var(--primary)', marginBottom: 16 }}><Icon className="icon" /></div>
            <h2 style={{ fontSize: 'var(--fs-xl)', marginBottom: 8 }}>{title}</h2>
            <p className="muted" style={{ marginBottom: 16 }}>{description}</p>
            <ul className="stack gap3" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {benefits.map((benefit) => {
                const [strongText, restText] = benefit.split(': ');
                return (
                  <li key={benefit} className="hstack gap2" style={{ alignItems: 'flex-start', flexWrap: 'nowrap', fontSize: 'var(--fs-sm)' }}>
                    <Check className="icon" style={{ color: 'var(--primary)', marginTop: 2 }} />
                    <span><strong>{strongText}:</strong> <span className="muted">{restText}</span></span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <div className="panel-soft" style={{ textAlign: 'center', padding: '48px 24px', marginTop: 48 }}>
        <h2>Ready to elevate your productivity?</h2>
        <p className="muted" style={{ margin: '10px auto 24px', maxWidth: '52ch' }}>Join thousands of users who are already leveraging DomAI to work smarter and learn faster.</p>
        <Link className="btn btn-primary" href="/chat">Try DomAI Now</Link>
      </div>
    </div>
  );
}
