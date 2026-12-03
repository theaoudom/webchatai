import Link from 'next/link';
import ArticleLayout, { articleMetadata, AdSlot } from '../../../components/site/ArticleLayout';

export const metadata = articleMetadata('ai-email-writing');

export default function ArticlePage() {
  return (
    <ArticleLayout slug="ai-email-writing">
      <p style={{ fontSize: 21, color: 'var(--text)' }}>
        Most work emails are not hard to write. They are just annoying: you know what you need to say, but finding the right tone for your manager, a client or a company that overcharged you takes time. An AI assistant can turn your rough notes into a clear draft in seconds. The trick is giving it the right details, and then editing the result so it still sounds like you.
      </p>

      <h2>What makes an email “clear and professional”?</h2>
      <p>
        Before prompting anything, it helps to know what you are aiming for. A good work email usually has:
      </p>
      <ul>
        <li><strong>A specific subject line.</strong> “Leave request: 14–16 May” is better than “Request.”</li>
        <li><strong>The point in the first two sentences.</strong> The reader should know what you want before they scroll.</li>
        <li><strong>Only the context they need.</strong> Enough to understand and decide, not your whole story.</li>
        <li><strong>A clear next step.</strong> What you want them to do, and by when.</li>
        <li><strong>A tone that fits the relationship.</strong> Polite with everyone, but warmer with a colleague than with a company you are complaining to.</li>
      </ul>
      <p>
        AI is good at structure and polish. It cannot know the facts, the relationship or what you actually want. Those come from you.
      </p>

      <AdSlot />

      <h2>The basic prompt formula</h2>
      <p>
        A vague request like “write an email asking for leave” gets a generic, slightly stiff template. Give the AI five things instead:
      </p>
      <ol>
        <li><strong>Who</strong> it is to, and your relationship (manager, client, a company’s support team).</li>
        <li><strong>What</strong> you want: the purpose in one sentence.</li>
        <li><strong>Key facts:</strong> dates, numbers, order IDs, what has already happened.</li>
        <li><strong>Tone:</strong> friendly, formal, firm, apologetic.</li>
        <li><strong>Length:</strong> “under 120 words” or “three short paragraphs.”</li>
      </ol>
      <pre>
{`Write an email to [who / relationship].
Purpose: [what I want, in one sentence].
Key facts: [dates, numbers, what happened].
Tone: [friendly / formal / firm / apologetic].
Length: [e.g. under 120 words].
Include a clear subject line. Don't invent any details
that I haven't given you - leave [brackets] instead.`}
      </pre>
      <p>
        That last line is important. If you leave out a detail, many AI models will make one up, such as a date, a reason or a name. Asking for brackets makes the gaps visible so you can fill them in.
      </p>

      <h2>Templates for common situations</h2>

      <h3>Asking for leave</h3>
      <blockquote>
        Write a short, polite email to my manager asking for annual leave from 14 to 16 May for a family event. My tasks for those days are the weekly sales report, which I can finish on the 13th. Offer to brief a colleague before I go. Friendly but professional tone, under 100 words.
      </blockquote>
      <p>
        Mentioning how your work will be covered answers your manager’s first question before they ask it.
      </p>

      <h3>Following up when nobody replied</h3>
      <blockquote>
        I emailed a client a week ago asking them to approve the design draft, and they haven’t replied. Write a polite follow-up that doesn’t sound annoyed, reminds them of the deadline (Friday the 20th) and makes it easy to reply with a simple yes or no. Under 80 words.
      </blockquote>
      <p>
        Good follow-ups are short and make replying easy. Ask the AI to end with a question that can be answered in one line.
      </p>

      <h3>Making a complaint</h3>
      <blockquote>
        Write a firm but polite complaint to an online store’s customer service. I ordered a laptop bag (order number [order number]) on 2 March, paid for 3-day delivery, and it arrived 10 days late with a broken zip. I want a refund of the delivery fee and a replacement bag. Stick to facts, no emotional language, and list what I want clearly at the end.
      </blockquote>
      <p>
        Complaints work best when they are calm, factual and specific about the outcome you want. Angry emails are easy to dismiss; a clear list of facts and requests is harder to ignore.
      </p>

      <h3>Apologising for a mistake</h3>
      <blockquote>
        I sent a client the wrong invoice, with another client’s amount on it. Write a short apology email that admits the mistake plainly, attaches the correct invoice, and explains we’ve added a check so it won’t happen again. Don’t over-apologise or make excuses. Under 100 words.
      </blockquote>
      <p>
        A good apology names the mistake, fixes it and says what changes. AI drafts tend to over-apologise (“I sincerely and deeply apologise for any inconvenience this may have caused”), so asking for a plain tone helps.
      </p>

      <h3>Requesting information</h3>
      <blockquote>
        Write an email to a university admissions office asking about the application deadline for the September intake of the Master’s in Public Health, whether IELTS is required, and if they accept scanned documents. Formal tone. Put the three questions in a numbered list so they’re easy to answer.
      </blockquote>
      <p>
        Numbered questions are a simple trick that makes it much more likely you get an answer to all of them, not just the first.
      </p>

      <h2>Setting the tone</h2>
      <p>
        Tone words matter, but they are interpreted loosely. If the first draft is off, adjust it with specific instructions instead of starting over:
      </p>
      <ul>
        <li><em>“Make it warmer; this is a colleague I work with every day.”</em></li>
        <li><em>“Less formal. Remove phrases like ‘I hope this email finds you well’.”</em></li>
        <li><em>“Firmer. I’ve already asked twice. Keep it polite but make the deadline clear.”</em></li>
        <li><em>“Shorter. Cut it to the three most important sentences.”</em></li>
        <li><em>“Rewrite it the way a busy person would write it on their phone.”</em></li>
      </ul>
      <p>
        You can also show the AI an example of your own writing: <em>“Here are two emails I wrote recently. Match this style.”</em> This is one of the most reliable ways to get a draft that sounds like you. Our article on <Link href="/blog/understanding-ai-prompts">understanding AI prompts</Link> explains why examples work so well.
      </p>

      <h2>Worked example: before and after</h2>
      <p>Here is a rough note someone might type, and the draft a good prompt produces.</p>
      <h3>Rough notes (the prompt)</h3>
      <blockquote>
        email to my team lead Dara. project report will be late, supplier sent the data 3 days late. can finish by thursday instead of monday. dont want to sound like im making excuses. short.
      </blockquote>
      <h3>AI draft</h3>
      <pre>
{`Subject: Project report - new delivery date Thursday

Hi Dara,

The project report won't be ready by Monday as planned.
The supplier sent their data three days late, and I need
it for the cost section.

I can have the full report to you by Thursday. If it helps,
I can send the finished sections on Monday so you can
review them early.

Thanks,
[Your name]`}
      </pre>
      <h3>Your edit</h3>
      <p>
        The draft is clear, but it is not finished. Read it as yourself and adjust:
      </p>
      <ul>
        <li>Is Thursday realistic? If you are not sure, say “Thursday at the latest.”</li>
        <li>Would you actually offer to send sections early? Only keep promises you will keep. The AI added that idea; it is your call.</li>
        <li>Does “Hi Dara” match how you normally write to her? Change the greeting and sign-off to your usual ones.</li>
      </ul>
      <p>
        Notice that the AI suggested something you never asked for (the early sections). That can be helpful, but always check that every promise in the email is one you mean.
      </p>

      <h2>Edit the draft so it sounds like you</h2>
      <p>
        People who know you will notice if your emails suddenly sound like a corporate brochure. A two-minute edit fixes most of it:
      </p>
      <ol>
        <li><strong>Read it aloud.</strong> Anything you would never say out loud, change.</li>
        <li><strong>Remove filler.</strong> Phrases like “I wanted to reach out,” “please do not hesitate to contact me” and “at your earliest convenience” can usually go.</li>
        <li><strong>Check every fact.</strong> Dates, amounts, names and order numbers. AI can quietly change a number or invent a detail.</li>
        <li><strong>Use your own greeting and sign-off.</strong></li>
        <li><strong>Check the promises.</strong> Make sure you can deliver everything the email commits you to.</li>
      </ol>

      <h2>Privacy: what not to paste</h2>
      <p>
        Whenever you paste text into an online AI tool, it is sent to a server to be processed. Before pasting, ask yourself whether you would be comfortable with that text leaving your computer.
      </p>
      <ul>
        <li><strong>Don’t paste passwords, bank details, ID numbers or card numbers.</strong> The AI never needs them to write an email.</li>
        <li><strong>Be careful with other people’s personal information.</strong> Health details, salaries or private complaints about a colleague are sensitive.</li>
        <li><strong>Check your workplace rules.</strong> Many companies have policies about putting confidential documents, client data or internal plans into AI tools.</li>
        <li><strong>Use placeholders.</strong> Write [client name], [amount] or [account number] in the prompt and fill in the real values in your email app afterwards.</li>
      </ul>
      <p>
        Placeholders are a good habit anyway: the AI writes the structure, and the sensitive details never leave your device.
      </p>

      <h2>Trying it in DomAI</h2>
      <p>
        You can use any of these prompts in <Link href="/chat">DomAI’s chat</Link> for free, without signing up. Your conversations are stored only in your browser on that device, and you can delete them from the chat settings. If you use Telegram, the DomAI bot (@get_domai_bot) can also help: reply to a message containing your draft with <strong>/fix</strong> to correct grammar and spelling, or <strong>/translate</strong> to translate it. As with any AI, read the result before you send it, because DomAI can make mistakes too.
      </p>

      <h2>Quick checklist before you hit send</h2>
      <ul>
        <li>Subject line says what the email is about.</li>
        <li>The request or main point is in the first two sentences.</li>
        <li>All facts, dates and numbers are correct.</li>
        <li>No [brackets] left unfilled.</li>
        <li>Tone fits the person, and it sounds like you.</li>
        <li>No sensitive data you didn’t mean to share.</li>
      </ul>
      <p>
        Used this way, AI does the tedious part, the structure and wording, while you stay in charge of the facts, the tone and the decisions. That is a fair split.
      </p>
    </ArticleLayout>
  );
}
