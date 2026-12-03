import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import LandingHero from '../components/landing/LandingHero';
import Reveal from '../components/landing/Reveal';
import AdSlot from '../components/site/AdSlot';
import { GameCard, PostRow } from '../components/site/Cards';
import { games } from '../data/games';
import { posts } from '../data/posts';

export const metadata = {
  alternates: { canonical: '/' },
  title: 'DomAI: free AI chat assistant and browser games',
  description: 'Ask DomAI anything: questions, explanations, writing help, code and plans. Free, no account needed. Plus quick browser games for your breaks.',
};

const MARQUEE = [
  'Explain black holes simply', 'Fix this Python error', 'Write a birthday message for my mom', 'Plan a week of healthy meals',
  'Summarize this article', 'Translate this into Khmer', 'Draft a cover letter for a barista job', 'What is compound interest?',
  'Give me 5 startup ideas', 'Make my email sound more polite',
];

function Ticks({ items }) {
  return <ul className="ticks">{items.map((t) => <li key={t}><Check className="icon" />{t}</li>)}</ul>;
}

export default function Home() {
  const featured = [...games.slice(3), games[0]];
  return (
    <>
      <LandingHero />

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map((q, i) => <span key={i}>{q}</span>)}
        </div>
      </div>

      <div className="container">
        <Reveal className="proof">
          <div><b>Free</b><span>No account, no card</span></div>
          <div><b data-count="3">3</b><span>Dom models to choose from</span></div>
          <div><b data-count="5">5</b><span>reply languages</span></div>
          <div><b data-count="6">6</b><span>browser games</span></div>
        </Reveal>

        <section className="show">
          <Reveal>
            <p className="eyebrow">Code</p>
            <h2>A pair programmer that explains itself.</h2>
            <p className="lead">Paste an error, ask for a function, or have a snippet explained line by line. Code comes back highlighted and ready to copy.</p>
            <Ticks items={['JavaScript, Python, React and more', 'One-click copy on every code block', 'Follow-up questions keep the context']} />
          </Reveal>
          <Reveal className="mini reveal-d2">
            <div className="mini-head"><i /><i /><i /><span>javascript</span></div>
            <div className="mini-body"><pre><span className="tok-c">{'// Reverse a string, emoji-safe'}</span>{'\n'}<span className="tok-k">const</span> <span className="tok-f">reverse</span>{' = (str) =>\n  [...str].'}<span className="tok-f">reverse</span>{'().'}<span className="tok-f">join</span>(<span className="tok-s">{'""'}</span>);{'\n\n'}<span className="tok-f">reverse</span>(<span className="tok-s">{'"hello 👋"'}</span>); <span className="tok-c">{'// "👋 olleh"'}</span></pre></div>
          </Reveal>
        </section>

        <section className="show flip">
          <Reveal>
            <p className="eyebrow">Write</p>
            <h2>From blank page to sent, in one message.</h2>
            <p className="lead">Emails, essays, captions and cover letters in the tone you want. Ask for it shorter, warmer or more formal, and DomAI rewrites it.</p>
            <Ticks items={['Reply in English, Khmer, Korean, Thai or Vietnamese', 'Read replies aloud', 'Speak your request with the microphone']} />
          </Reveal>
          <Reveal className="mini reveal-d2">
            <div className="mini-head"><i /><i /><i /><span>draft</span></div>
            <div className="mini-body" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.7 }}>
              <p><b>Subject:</b> Request for Friday off</p><br /><p>Hi Dara,</p><br /><p>Could I take this Friday off? My tasks for the week will be done by Thursday, and Sokha has agreed to cover anything urgent.</p><br /><p>Thanks for considering it!</p><p>Best,<br />Vanna</p>
            </div>
          </Reveal>
        </section>

        <section className="show">
          <Reveal>
            <p className="eyebrow">Plan</p>
            <h2>Turn a vague idea into a clear plan.</h2>
            <p className="lead">Trips, study schedules, projects and workouts, broken into steps you can actually follow.</p>
            <Ticks items={['Day-by-day and step-by-step plans', 'Budgets and checklists', 'Saved in your chat history on this device']} />
          </Reveal>
          <Reveal className="mini reveal-d2">
            <div className="mini-head"><i /><i /><i /><span>3-day plan</span></div>
            <div className="mini-body">
              <div className="plan-row"><b>Day 1</b><span>Sunrise at Angkor Wat, then Angkor Thom and Bayon</span></div>
              <div className="plan-row"><b>Day 2</b><span>Ta Prohm early, Banteay Srei, evening at the Old Market</span></div>
              <div className="plan-row"><b>Day 3</b><span>Floating village on Tonlé Sap, cafés on Pub Street</span></div>
              <div className="plan-row"><b>Tip</b><span>Buy the 3-day temple pass and rent a tuk-tuk per day</span></div>
            </div>
          </Reveal>
        </section>

        <Reveal as="section" className="section" id="games" style={{ borderTop: '1px solid var(--border)' }}>
          <div className="section-head"><h2>Take a break</h2><Link href="/games">All games →</Link></div>
          <div className="grid g4">{featured.map((g) => <GameCard key={g.id} game={g} />)}</div>
        </Reveal>

        <AdSlot />

        <Reveal as="section" className="section" id="blog" style={{ paddingTop: 0 }}>
          <div className="section-head"><h2>From the blog</h2><Link href="/blog">All articles →</Link></div>
          {posts.slice(0, 3).map((p) => <PostRow key={p.slug} post={p} />)}
        </Reveal>

        <Reveal as="section" className="section" id="faq" style={{ paddingTop: 0 }}>
          <div className="section-head"><h2>Questions</h2><Link href="/faq">All FAQ →</Link></div>
          <div className="faq-mini">
            <div className="card"><h4 style={{ marginBottom: 8 }}>Is DomAI free?</h4><p className="muted" style={{ fontSize: 14 }}>Yes. Chat and games are free to use, with no account and no card.</p></div>
            <div className="card"><h4 style={{ marginBottom: 8 }}>Where are my chats saved?</h4><p className="muted" style={{ fontSize: 14 }}>Only in your browser on this device. You can delete them any time in chat settings.</p></div>
            <div className="card"><h4 style={{ marginBottom: 8 }}>Is there a phone app?</h4><p className="muted" style={{ fontSize: 14 }}>Yes, an Android app with the same chat and games is available on the Get the app page.</p></div>
          </div>
        </Reveal>

        <Reveal as="section" className="section" style={{ paddingTop: 0, maxWidth: 760 }}>
          <p className="eyebrow">How it works</p>
          <h2 style={{ margin: '12px 0 20px', fontSize: 'clamp(26px,4vw,36px)' }}>What to expect from DomAI</h2>
          <div className="prose" style={{ fontSize: 'var(--fs-md)' }}>
            <p><strong>It is a chat, not a search engine.</strong> You describe what you need in normal words, and DomAI answers in full sentences. You can then ask follow-up questions (“shorter”, “explain step 2”, “now in Khmer”) and it keeps the earlier messages in mind, so you refine an answer instead of starting over.</p>
            <p><strong>Your chats stay on your device.</strong> There is no account. Your conversation history is saved in your own browser, so it is only on the device you used, and you can delete one chat or all of them from chat settings. Each message is sent to the AI model to get a reply, so avoid pasting passwords, ID numbers or other private details.</p>
            <p><strong>Pick how it answers.</strong> In Settings you can choose between three Dom models (faster or more thorough), set replies to English, Khmer, Korean, Thai or Vietnamese, and have answers read aloud. In supported browsers you can also speak your question with the microphone.</p>
            <p><strong>It can be wrong.</strong> Like every AI assistant, DomAI sometimes states things confidently that are not true. Use it to draft, explain and brainstorm, and check facts, numbers and anything about health, money or the law with a reliable source. Our guide <Link href="/blog/check-ai-answers">How to tell if an AI answer is right</Link> shows how.</p>
          </div>
        </Reveal>
      </div>

      <section className="night cta">
        <div className="orbs" aria-hidden="true"><span className="o1" style={{ top: -120 }} /><span className="o2" style={{ top: 40 }} /><span className="o3" style={{ top: -60 }} /></div>
        <Reveal className="container">
          <h2>Your next answer is <em>one question</em> away.</h2>
          <p className="lead">Free, private, and ready when you are.</p>
          <div className="hstack gap3" style={{ justifyContent: 'center' }}>
            <Link className="btn btn-primary btn-lg btn-glow" href="/chat">Start chatting <ArrowRight className="icon" /></Link>
            <Link className="btn btn-secondary btn-lg" href="/store">Get the Android app</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
