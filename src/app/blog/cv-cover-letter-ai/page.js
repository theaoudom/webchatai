import Link from 'next/link';
import ArticleLayout, { articleMetadata, AdSlot } from '../../../components/site/ArticleLayout';

export const metadata = articleMetadata('cv-cover-letter-ai');

export default function ArticlePage() {
  return (
    <ArticleLayout slug="cv-cover-letter-ai">
      <p style={{ fontSize: 21, color: 'var(--text)' }}>
        AI can turn a blank page into a decent CV draft in minutes. The risk is that it also turns you into a generic candidate with the same polished phrases as everyone else, or worse, adds skills you don’t have. This guide shows how to use an AI assistant as an editor that works with your real experience, so the result is stronger but still honest and still recognisably you.
      </p>

      <h2>Start with your facts, not with the AI</h2>
      <p>
        The quality of an AI-written CV depends almost completely on what you give it. If you type “write me a CV for a marketing job”, the AI has nothing to work with except guesses, and guesses become invented experience.
      </p>
      <p>
        Before you open any chat, spend twenty minutes writing a plain “fact sheet” in your own words. It doesn’t need to be well written. Include:
      </p>
      <ul>
        <li><strong>Each job or role</strong>: title, organisation, dates, and what you actually did day to day.</li>
        <li><strong>Results you can point to</strong>: things you improved, problems you solved, numbers you genuinely know (customers served, items sold, people trained, time saved).</li>
        <li><strong>Education and training</strong>: degrees, courses, certificates, with dates.</li>
        <li><strong>Skills</strong>: tools, software, languages you speak and how well.</li>
        <li><strong>Volunteering, projects or side work</strong> that shows relevant ability.</li>
      </ul>
      <p>
        If you only remember a rough number, write it as rough (“around 40 customers a day”) and keep it that way. This fact sheet is your source of truth. Everything the AI writes must trace back to it.
      </p>

      <h2>Protect your privacy first</h2>
      <p>
        Before pasting anything into an AI tool, remove details that nobody needs to draft a CV: national ID or passport numbers, your full home address, date of birth, bank details, and references’ phone numbers. Use placeholders like “[phone]” and “[email]” and fill them in yourself at the end. This applies to any online tool, not just AI.
      </p>

      <AdSlot />

      <h2>Tailor the CV to a specific job ad</h2>
      <p>
        A single CV sent to every employer is rarely the best version. Recruiters look for evidence that you match <em>their</em> requirements, and many companies use software that screens CVs for relevant keywords. AI is good at comparing two texts, so let it compare the job ad with your fact sheet.
      </p>
      <pre>{`Here is a job ad and my fact sheet.

1. List the 6 most important requirements in the job ad.
2. For each one, tell me which parts of my fact sheet are evidence for it.
3. Tell me honestly which requirements I have little or no evidence for.

Do not invent any experience. Only use what's in my fact sheet.

JOB AD:
[paste]

MY FACT SHEET:
[paste]`}</pre>
      <p>
        The third question is the useful one. It shows you the gaps, so you can decide whether to mention related experience, address it in your cover letter, or accept that this role may be a stretch.
      </p>

      <h2>Turn duties into achievements (without inventing anything)</h2>
      <p>
        Most first-draft CVs list duties: what you were supposed to do. Strong CVs show achievements: what happened because you did it. AI is helpful here, as long as you keep it honest.
      </p>
      <h3>Before and after</h3>
      <p><strong>Before (duty):</strong></p>
      <blockquote>
        “Responsible for answering customer emails.”
      </blockquote>
      <p><strong>After (achievement, using only real facts):</strong></p>
      <blockquote>
        “Answered around 50 customer emails a day and created a set of reply templates for common questions, which the rest of the team adopted.”
      </blockquote>
      <p>
        Notice that the “after” version doesn’t claim a percentage improvement or an award. It just adds the real scale (around 50 a day) and a real contribution (the templates). That is the kind of detail the AI should draw out of you, not make up.
      </p>
      <h3>A prompt that asks questions instead of guessing</h3>
      <blockquote>
        “Here is a bullet point from my CV: ‘Responsible for stock management at a small clothing shop.’ Don’t rewrite it yet. Ask me 4 questions that would help turn it into an achievement-focused bullet. After I answer, write 2 versions using only my answers.”
      </blockquote>
      <p>
        This approach works well because the AI interviews you, the way a good career adviser would. You will often remember things you had forgotten you did.
      </p>
      <p>
        A useful pattern for each bullet is <strong>action + task + result</strong>: start with a strong verb (organised, trained, reduced, built, introduced), say what you worked on, then say what changed. If you don’t know the result, it is fine to leave it out. An honest, specific bullet beats an impressive vague one.
      </p>

      <h2>Write a cover letter with a clear structure</h2>
      <p>
        A cover letter should be short, usually under one page, and specific to the employer. A simple four-part structure works for most roles:
      </p>
      <ol>
        <li><strong>Opening</strong>: the job you are applying for and one sentence on why you are a good fit.</li>
        <li><strong>Evidence</strong>: one or two short paragraphs connecting your real experience to the two or three most important requirements in the ad.</li>
        <li><strong>Why them</strong>: something specific about the organisation that genuinely interests you. Do your own research here; don’t let the AI make up facts about the company.</li>
        <li><strong>Close</strong>: thank them, and say you would welcome the chance to discuss the role.</li>
      </ol>
      <h3>Prompt template for a first draft</h3>
      <pre>{`Write a cover letter draft for the job ad below.

Rules:
- Under 300 words, 4 short paragraphs.
- Use only experience from my fact sheet. Do not add skills or results.
- Focus on these 3 requirements: [list them].
- For "why this company", use this reason I wrote: [your reason].
- Plain, confident, friendly language. Avoid clichés such as
  "I am writing to express my interest" and "team player".

JOB AD: [paste]
MY FACT SHEET: [paste]`}</pre>

      <h2>Make it sound like you</h2>
      <p>
        AI-written text often has a recognisable style: long, smooth sentences and impressive-sounding words that don’t say much. Recruiters read many applications and quickly notice phrases like “passionate, results-driven professional” or “proven track record of excellence”.
      </p>
      <p>A few ways to keep your own voice:</p>
      <ul>
        <li><strong>Give it a sample.</strong> Paste a short paragraph you wrote yourself (an email or message) and say, “Match the tone and sentence length of this sample.”</li>
        <li><strong>Ask for simpler words.</strong> “Rewrite this at a plainer level. Use words I’d actually say in an interview.”</li>
        <li><strong>Edit by reading aloud.</strong> If a sentence feels strange to say, change it. You should be comfortable explaining every line in an interview.</li>
        <li><strong>Remove filler.</strong> Ask: “Highlight any phrase in this letter that is generic and could appear in anyone’s cover letter.”</li>
      </ul>

      <h2>Proofread properly</h2>
      <p>
        Small errors can make a strong application look careless. AI is a good proofreader, especially if you are writing in a second language. Try:
      </p>
      <blockquote>
        “Proofread this CV. List spelling, grammar and punctuation mistakes, and any inconsistencies in dates, tense or formatting. Don’t rewrite the content; just show me the problems and suggested fixes.”
      </blockquote>
      <p>
        Asking for a list of problems, rather than a full rewrite, keeps you in control. Then do a final check yourself: are dates consistent, is the company name spelled correctly, does the contact information work?
      </p>

      <h2>Mistakes to avoid</h2>
      <h3>Fabricated skills and results</h3>
      <p>
        AI sometimes fills gaps with plausible details: a percentage, a software tool, a certification. These can be hard to spot because they sound reasonable. Compare every line with your fact sheet and delete anything that isn’t true. A false claim can be discovered in an interview, a skills test or a reference check, and it can cost you the job even after you are hired.
      </p>
      <h3>Generic phrases</h3>
      <p>
        “Hard-working”, “detail-oriented” and “excellent communication skills” say nothing on their own. Replace each one with a specific example that shows the quality.
      </p>
      <h3>Sending the same letter everywhere</h3>
      <p>
        If your cover letter could be sent to any company by changing the name, it isn’t doing its job. Tailor at least the evidence and the “why them” sections each time.
      </p>
      <h3>Wrong local conventions</h3>
      <p>
        CV expectations differ by country and industry: whether to include a photo, how long a CV should be, whether to list personal details. Ask the AI about common conventions for your target country, then confirm with the employer’s instructions or a local careers service.
      </p>

      <h2>A simple workflow to follow</h2>
      <ol>
        <li>Write your fact sheet, and remove private details.</li>
        <li>Ask the AI to compare it with the job ad and identify gaps.</li>
        <li>Improve your bullets one by one, letting the AI ask you questions.</li>
        <li>Draft the cover letter with clear rules and your own “why them” reason.</li>
        <li>Adjust the tone to sound like you, then proofread.</li>
        <li>Check every claim against your facts before you send it.</li>
      </ol>
      <p>
        You can try these prompts in the <Link href="/chat">DomAI chat</Link>, which is free and needs no account. Chats are saved only in your browser on your device and can be deleted in chat settings, but it is still best to remove personal details before pasting. If you would like to get better at instructing AI in general, read <Link href="/blog/understanding-ai-prompts">understanding AI prompts</Link>.
      </p>
    </ArticleLayout>
  );
}
