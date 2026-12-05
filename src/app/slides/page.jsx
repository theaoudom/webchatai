import { ChevronDown, Send } from 'lucide-react';
import SlidesTool from '../../components/slides/SlidesTool';
import AdSlot from '../../components/site/AdSlot';

export const metadata = {
  alternates: { canonical: '/slides' },
  title: 'AI Slides Maker: Turn Any Topic into a PowerPoint · DomAI',
  description: 'Free AI presentation maker. Type a topic, choose 3 to 30 slides and a language (English, Khmer, Korean and more), and download an editable PowerPoint file.',
};

// Optional link to the Telegram bot, e.g. https://t.me/YourBot
const TELEGRAM_URL = process.env.NEXT_PUBLIC_TELEGRAM_BOT_URL;

const FAQ = [
  ['Is it free?', 'Yes. There is no sign-up. To keep it fair for everyone, each person can make up to 5 decks an hour.'],
  ['Can I edit the slides?', 'Yes. The file is a normal PowerPoint file. Open it in PowerPoint, Google Slides or Keynote and change any text, colour or layout.'],
  ['Does it add pictures?', 'Not yet. Dom writes titles and bullet points in a clean layout. You can add your own pictures after you download.'],
  ['Do you keep my topic?', 'Your topic is sent to the AI to write the slides and is not saved by DomAI. See the Privacy Policy for details.'],
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
};

export default function SlidesPage() {
  return (
    <SlidesTool>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <section className="container" style={{ maxWidth: 880, marginTop: 80 }}>
        <div className="section-head"><h2>How it works</h2></div>
        <div className="grid g3 howto">
          <div className="card"><span className="num">1</span><h4>Describe your topic</h4><p className="muted" style={{ fontSize: 14 }}>Add the audience if you can, like &quot;for grade 7&quot; or &quot;for investors&quot;. Dom writes better slides with it.</p></div>
          <div className="card"><span className="num">2</span><h4>Choose length and language</h4><p className="muted" style={{ fontSize: 14 }}>Pick 3 to 30 slides. Slides can be in English, Khmer, Korean and more.</p></div>
          <div className="card"><span className="num">3</span><h4>Download and edit</h4><p className="muted" style={{ fontSize: 14 }}>You get a normal .pptx file: a cover, an agenda, your content slides and a summary.</p></div>
        </div>

        <div className="panel-soft hstack gap4 between" style={{ marginTop: 24 }}>
          <div className="hstack gap3" style={{ flexWrap: 'nowrap' }}><div className="row-ico" style={{ background: 'var(--surface)' }}><Send className="icon" /></div><div><b>Also on Telegram</b><p className="muted" style={{ fontSize: 14 }}>In any chat with Dom, send <span className="mono">/slides 10 your topic</span> and get the file back in the chat.</p></div></div>
          {TELEGRAM_URL && <a className="btn btn-secondary btn-sm" href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">Open in Telegram</a>}
        </div>

        <div style={{ marginTop: 56 }}>
          <div className="section-head"><h2>Questions</h2></div>
          {FAQ.map(([q, a]) => (
            <details className="faq-item" key={q}><summary>{q} <ChevronDown className="icon faint" /></summary><p>{a}</p></details>
          ))}
        </div>

        <AdSlot />
      </section>
    </SlidesTool>
  );
}
