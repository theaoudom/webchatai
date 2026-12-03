import Link from 'next/link';
import ArticleLayout, { articleMetadata, AdSlot } from '../../../components/site/ArticleLayout';

export const metadata = articleMetadata('check-ai-answers');

export default function ArticlePage() {
  return (
    <ArticleLayout slug="check-ai-answers">
      <p style={{ fontSize: 21, color: 'var(--text)' }}>
        AI assistants write in a calm, confident voice, whether they are right or wrong. That is what makes their mistakes easy to miss. You do not need to be an expert to catch most of them, though. With a few habits and a short checklist, you can tell when an answer is probably solid and when it needs checking before you rely on it.
      </p>

      <h2>Why AI gets things wrong: hallucinations, simply explained</h2>
      <p>
        An AI chat model does not look facts up in a database the way a search engine does. It generates text by predicting, word by word, what is likely to come next based on patterns it learned during training. Most of the time those patterns produce correct, useful answers. Sometimes they produce something that <em>sounds</em> right but is not.
      </p>
      <p>
        When an AI states something false as if it were true, people call it a <strong>hallucination</strong>. Common examples include:
      </p>
      <ul>
        <li>A book, article or court case that does not exist, complete with a realistic title and author.</li>
        <li>A wrong date, statistic or quote, presented with total confidence.</li>
        <li>A website link that leads nowhere.</li>
        <li>A software function or setting that sounds plausible but was never real.</li>
        <li>A calculation where one step is quietly wrong, so the final number is wrong too.</li>
      </ul>
      <p>
        There are a few other reasons for errors, too. A model’s knowledge stops at a certain point in time, so it may not know about recent events, new laws or updated prices. It may misunderstand your question. And if your question contains a wrong assumption, it may go along with it instead of correcting you.
      </p>
      <p>
        None of this means AI is useless. It means AI is a fast first draft, not a final authority.
      </p>

      <AdSlot />

      <h2>Red flags to watch for</h2>
      <p>These signs don’t prove an answer is wrong, but they mean you should slow down and check.</p>
      <h3>Very specific details you didn’t ask for</h3>
      <p>
        Exact figures, precise dates, named experts, page numbers and direct quotes are exactly the kind of detail AI can invent. The more precise a claim, the more important it is to confirm it.
      </p>
      <h3>Sources that look perfect</h3>
      <p>
        A neat list of references with titles, authors and years can be partly or completely made up. Treat any citation as unverified until you have found it yourself.
      </p>
      <h3>Answers that change when you ask again</h3>
      <p>
        Ask the same factual question in a new chat, or ask “Are you sure?” If the answer changes each time, the model is likely guessing.
      </p>
      <h3>It agrees with whatever you suggest</h3>
      <p>
        If you ask “Isn’t it true that…?” and the AI happily agrees, try asking the opposite. Models can be overly agreeable, especially with leading questions.
      </p>
      <h3>Recent or local information</h3>
      <p>
        Questions about this week’s news, current prices, opening hours, exchange rates or very local topics are areas where the AI’s information is most likely outdated or missing.
      </p>
      <h3>Too-good-to-be-true certainty on uncertain topics</h3>
      <p>
        Real experts often say “it depends.” If a question genuinely depends on circumstances and the AI gives one confident answer with no conditions, be careful.
      </p>

      <h2>Ask for sources, then actually check them</h2>
      <p>
        Asking an AI for sources is useful, but only if you follow through. A good prompt:
      </p>
      <blockquote>
        What are the main causes of inflation? For each point, tell me what kind of source would confirm it (for example a central bank website or an economics textbook), and say how confident you are. Don’t invent specific titles or links if you’re not sure they exist.
      </blockquote>
      <p>Then check:</p>
      <ol>
        <li><strong>Does the source exist?</strong> Search for the exact title or open the link.</li>
        <li><strong>Does it say what the AI claimed?</strong> A real source can still be misquoted. Find the relevant part and read it.</li>
        <li><strong>Is it trustworthy?</strong> Official bodies, established publishers, universities and the original organisation are generally better than anonymous blogs.</li>
        <li><strong>Is it current?</strong> Check the date, especially for health guidance, laws and technology.</li>
      </ol>
      <p>
        If you can’t find the source, assume the claim is unconfirmed, no matter how convincing it sounded.
      </p>

      <h2>Cross-checking numbers and dates</h2>
      <p>
        Numbers are where small errors cause the biggest problems. A few simple checks:
      </p>
      <ul>
        <li><strong>Redo the maths yourself</strong> with a calculator for anything that matters, such as a budget, a dose conversion or a loan repayment.</li>
        <li><strong>Ask the AI to show its working</strong> step by step. Errors are easier to spot when every step is visible.</li>
        <li><strong>Sanity-check the size.</strong> Does the answer make sense? A monthly phone bill of several thousand dollars, or a city with a population larger than its country, should make you stop.</li>
        <li><strong>Check dates against a calendar</strong>, including the day of the week.</li>
        <li><strong>Watch units and currencies.</strong> Miles and kilometres, dollars and riel, per month and per year.</li>
      </ul>

      <h2>Worked example: catching a mistake</h2>
      <p>Here is a sample exchange that shows how these checks work in practice.</p>
      <blockquote>
        <strong>User:</strong> I’m saving $150 a month. How much will I have after 3 years, with no interest?<br />
        <strong>AI:</strong> After 3 years you will have $4,800.
      </blockquote>
      <p>
        The answer is short and sounds confident. But a quick check shows a problem: 3 years is 36 months, and 36 × 150 is 5,400, not 4,800. (4,800 would be 32 months.) Asking the AI to show its working usually exposes this kind of slip:
      </p>
      <blockquote>
        <strong>User:</strong> Please show your working step by step.<br />
        <strong>AI:</strong> 3 years × 12 months = 36 months. 36 × $150 = $5,400. I made an error earlier. The correct total is $5,400.
      </blockquote>
      <p>
        Two lessons: simple maths can go wrong, and asking for the steps is a cheap way to check. For anything important, still do the calculation yourself. The AI correcting itself is helpful, but it is not proof.
      </p>

      <h2>High-stakes topics: use AI to prepare, not to decide</h2>
      <p>
        For some topics, a wrong answer can hurt your health, your money or your legal position. In these areas, AI can help you <em>understand</em> and <em>prepare</em>, but the decision should involve a qualified professional.
      </p>
      <h3>Health</h3>
      <p>
        AI can explain medical terms, help you understand what a test is for, or help you write down questions for your doctor. It cannot examine you, does not know your full history, and may be wrong. For symptoms, medication, doses or treatment, talk to a doctor or pharmacist. In an emergency, contact local emergency services, not a chatbot.
      </p>
      <h3>Money</h3>
      <p>
        AI can explain concepts such as interest, budgeting or how a type of investment works in general. It does not know your situation, and its information about rates, fees and products may be outdated. For decisions about loans, investments or taxes, check with your bank, the official source or a qualified financial adviser.
      </p>
      <h3>Law</h3>
      <p>
        Laws differ between countries and change over time, and AI often mixes up rules from different places. Use it to understand general terms or prepare questions, then confirm with a lawyer or the relevant government office before acting.
      </p>
      <p>A useful prompt for these topics:</p>
      <blockquote>
        I have an appointment with my doctor about recurring headaches. Help me prepare: what information should I bring, and what questions should I ask? Don’t try to diagnose me.
      </blockquote>

      <h2>Prompts that make answers easier to check</h2>
      <p>You can reduce errors, and make the remaining ones easier to spot, by how you ask:</p>
      <ul>
        <li><em>“If you’re not sure, say so instead of guessing.”</em></li>
        <li><em>“Separate what is well established from what is debated or uncertain.”</em></li>
        <li><em>“Show your reasoning step by step.”</em></li>
        <li><em>“What could make this answer wrong or out of date?”</em></li>
        <li><em>“Give me the strongest argument against what you just said.”</em></li>
        <li><em>“Only use the text I pasted below to answer. If the answer isn’t in it, tell me.”</em></li>
      </ul>
      <p>
        The last one is especially helpful: when you give the AI the document and ask it to answer only from that text, it has less room to invent. You can then check its answer against the document directly. Our <Link href="/blog/prompt-engineering-guide">prompt engineering guide</Link> has more on writing precise prompts.
      </p>

      <h2>The checklist</h2>
      <p>Before you rely on an AI answer, run through these questions:</p>
      <ol>
        <li><strong>How much does it matter if this is wrong?</strong> A dinner recipe needs less checking than a medicine dose.</li>
        <li><strong>Are there specific facts</strong> such as names, numbers, dates or quotes? Verify the important ones.</li>
        <li><strong>Did it cite sources?</strong> Do they exist, and do they say what it claimed?</li>
        <li><strong>Is the topic recent or local?</strong> If so, check a current, official source.</li>
        <li><strong>Did you redo the maths</strong> for any calculation you’ll act on?</li>
        <li><strong>Does it stay the same</strong> if you ask again or ask “Are you sure?”</li>
        <li><strong>Does it make sense</strong> given what you already know?</li>
        <li><strong>Is this health, money or law?</strong> Then confirm with a professional.</li>
      </ol>

      <h2>A note on DomAI</h2>
      <p>
        Everything above applies to every AI assistant, including ours. <Link href="/chat">DomAI</Link> can make mistakes, just like any other AI chat, and we would rather you check an answer than trust it blindly. If you are curious how DomAI handles your chats and data, our <Link href="/faq">FAQ</Link> explains it.
      </p>
      <p>
        The goal is not to distrust AI completely. It is to use it the way you would use a knowledgeable friend: helpful, quick, often right, and still worth double-checking when it really counts.
      </p>
    </ArticleLayout>
  );
}
