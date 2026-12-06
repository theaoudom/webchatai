import Link from 'next/link';
import { ArrowRight, Check, Sparkles, Mic, Send } from 'lucide-react';
import LandingHero from '../components/landing/LandingHero';
import Reveal from '../components/landing/Reveal';
import AdSlot from '../components/site/AdSlot';
import { GameCard, PostRow } from '../components/site/Cards';
import { games } from '../data/games';
import { posts } from '../data/posts';

export const metadata = {
  alternates: { canonical: '/' },
  title: 'DomAI: free AI chat, AI slides maker and speaking practice',
  description: 'Ask DomAI anything, turn any topic into an editable PowerPoint, or practise Khmer, English, Korean and more out loud with instant corrections. Free, no account needed.',
};

// Optional link to the Telegram bot, e.g. https://t.me/YourBot
const TELEGRAM_URL = process.env.NEXT_PUBLIC_TELEGRAM_BOT_URL;

const MARQUEE = [
  'Make 10 slides about climate change', 'Practise ordering coffee in Korean', 'Explain black holes simply', 'Fix this Python error', 'Write a birthday message for my mom', 'Plan a week of healthy meals',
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
          <div><b data-count="30">30</b><span>slides per deck, in 7 languages</span></div>
          <div><b data-count="6">6</b><span>languages to practise speaking</span></div>
          <div><b data-count="6">6</b><span>browser games</span></div>
        </Reveal>

        <section className="show" id="tools">
          <Reveal>
            <p className="eyebrow">AI Slides · New</p>
            <h2>A finished PowerPoint in 20 seconds.</h2>
            <p className="lead">Type a topic, choose how many slides, and download a .pptx you can edit. Great for class, work meetings and pitches.</p>
            <Ticks items={['3 to 30 slides, with a cover, agenda and summary', 'In English, Khmer, Korean and 4 more languages', 'Opens in PowerPoint, Google Slides and Keynote']} />
            <div className="cta-row"><Link className="btn btn-primary btn-lg" href="/slides"><Sparkles className="icon" />Make slides</Link></div>
          </Reveal>
          <Reveal className="mini reveal-d2">
            <div className="mini-head"><i /><i /><i /><span>the-water-cycle.pptx</span></div>
            <div className="deck-mini">
              <div className="thumb"><div className="slide cover"><h5>The Water Cycle</h5><p>How water moves around our planet</p></div></div>
              <div className="thumb"><div className="slide"><h5>Evaporation</h5><ul><li>The sun heats oceans and lakes</li><li>Water turns into vapour</li></ul></div></div>
              <div className="thumb"><div className="slide"><h5>Condensation</h5><ul><li>Vapour rises and cools</li><li>Droplets form clouds</li></ul></div></div>
            </div>
          </Reveal>
        </section>

        <section className="show flip">
          <Reveal>
            <p className="eyebrow">Speak with Dom · New</p>
            <h2>Practise speaking. Get fixed instantly.</h2>
            <p className="lead">Have a real conversation out loud, one turn at a time. After each sentence, Dom shows a better way to say it and explains why, in English or Khmer.</p>
            <Ticks items={['Khmer, Lao, English, Korean, Japanese, Chinese, French, Spanish', 'Real situations: café, job interview, airport and more', 'Dom speaks back, and you can slow it down']} />
            <div className="cta-row"><Link className="btn btn-primary btn-lg" href="/speak"><Mic className="icon" />Start talking</Link></div>
          </Reveal>
          <Reveal className="mini reveal-d2">
            <div className="mini-head"><i /><i /><i /><span>English · Ordering at a café</span></div>
            <div className="talk-mini">
              <div className="msg-ai"><div className="ai-mark"><svg viewBox="0 0 32 32"><path d="M10 9h5.5a7 7 0 0 1 0 14H10Z" fill="none" stroke="var(--on-primary)" strokeWidth="3" strokeLinejoin="round" /><circle cx="25" cy="25" r="4" fill="var(--accent)" /></svg></div><div className="ai-body"><div className="ai-line">How would you like to pay?</div></div></div>
              <div className="user-turn"><span className="heard">Dom heard</span><div className="msg-user">Can I pay by card? I don&apos;t have many cash.</div></div>
              <div className="fix better"><div className="fix-head"><Sparkles className="icon" />Better way to say it</div><div className="fix-line">Can I pay by card? I don&apos;t have <del>many</del> <ins>much</ins> cash.</div><p className="fix-why">&quot;Cash&quot; is uncountable, so use &quot;much&quot;, not &quot;many&quot;.</p></div>
            </div>
          </Reveal>
        </section>

        <section className="show" style={{ borderTop: '1px solid var(--border)' }}>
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

        <Reveal as="section" className="panel-soft tg" style={{ margin: 'var(--s4) 0 var(--s16)' }}>
          <div><p className="eyebrow">Telegram</p><h3 style={{ marginTop: 8 }}>Add Dom to your Telegram group</h3><p className="muted" style={{ fontSize: 14, marginTop: 6, maxWidth: '56ch' }}>Reply to any message with a command, and Dom answers right in the chat. Slides come back as a file.</p>
            <div className="tg-cmds"><span><b>/fix</b> grammar</span><span><b>/translate</b> any language</span><span><b>/slides</b> a deck</span><span><b>/ask</b> anything</span><span><b>/alarm</b> a reminder</span></div></div>
          {TELEGRAM_URL && <a className="btn btn-primary" href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer"><Send className="icon" />Open in Telegram</a>}
        </Reveal>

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
            <div className="card"><h4 style={{ marginBottom: 8 }}>Is DomAI free?</h4><p className="muted" style={{ fontSize: 14 }}>Yes. Chat, slides, speaking practice and games are free, with no account and no card.</p></div>
            <div className="card"><h4 style={{ marginBottom: 8 }}>Can Dom make PowerPoint slides?</h4><p className="muted" style={{ fontSize: 14 }}>Yes. Open <Link href="/slides">Slides</Link>, type a topic and download an editable .pptx with 3 to 30 slides.</p></div>
            <div className="card"><h4 style={{ marginBottom: 8 }}>How does speaking practice work?</h4><p className="muted" style={{ fontSize: 14 }}>Pick a language and a situation in <Link href="/speak">Speak</Link>, then talk. After each sentence Dom shows a corrected version and explains it.</p></div>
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
            <Link className="btn btn-secondary btn-lg" href="/slides">Make slides</Link>
            <Link className="btn btn-secondary btn-lg" href="/speak">Practise speaking</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
