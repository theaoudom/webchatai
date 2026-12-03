import Link from 'next/link';
import ArticleLayout, { articleMetadata, AdSlot } from '../../../components/site/ArticleLayout';

export const metadata = articleMetadata('study-with-ai');

export default function ArticlePage() {
  return (
    <ArticleLayout slug="study-with-ai">
      <p style={{ fontSize: 21, color: 'var(--text)' }}>
        An AI assistant can be the most patient study partner you have ever had. It will quiz you at midnight, explain the same idea five different ways, and never get tired of your questions. It can also quietly make you worse at your subject if you let it do the thinking for you. This guide shows how to use AI to actually learn, with prompts you can copy today.
      </p>

      <h2>The one rule: make the AI ask, not answer</h2>
      <p>
        Most people open an AI chat and ask it for answers. That feels productive, but reading an answer is not the same as being able to produce it. In the exam room you will not have the AI. You will only have what is in your head.
      </p>
      <p>
        Learning research has shown for a long time that two habits work especially well: <strong>retrieval practice</strong> (pulling information out of your memory, for example by answering questions) and <strong>spacing</strong> (reviewing the same material several times over days instead of once). Re-reading notes and highlighting feel comfortable, but they tend to produce weaker long-term memory.
      </p>
      <p>
        So the rule for this whole article is simple: <strong>use the AI to make you think, not to think for you.</strong> Ask it to quiz you, to check your explanations, and to plan your reviews. Keep the hard part, remembering and reasoning, for yourself.
      </p>

      <AdSlot />

      <h2>Technique 1: Ask for quizzes (active recall)</h2>
      <p>
        Paste your notes or a section of your textbook into the chat and ask for questions, not a summary. The key details are: one question at a time, wait for your answer, then give feedback. Without that instruction, many AI tools will print all the questions with the answers right underneath, which defeats the purpose.
      </p>
      <pre>
{`Here are my biology notes on cell respiration:
[paste notes]

Quiz me on these notes. Rules:
- Ask ONE question at a time and wait for my answer.
- Mix easy recall questions with "why" and "what would happen if" questions.
- After each answer, tell me if I was right, what I missed, and the correct answer.
- Keep a list of topics I got wrong and show it to me at the end.`}
      </pre>
      <p>
        Answer in your own words, even if you are unsure. A wrong answer that gets corrected is far more useful than a right answer you copied. When you finish, the list of weak topics becomes your study plan for tomorrow.
      </p>
      <h3>Useful variations</h3>
      <ul>
        <li><em>“Give me 10 flashcards from this text: question on one line, answer on the next. Focus on definitions and dates.”</em></li>
        <li><em>“Make a 15-question multiple-choice test at the level of a final-year high school exam. Don’t show the answers until I type DONE.”</em></li>
        <li><em>“Ask me questions that connect this chapter to the previous one on photosynthesis.”</em></li>
      </ul>

      <h2>Technique 2: Explain it back (the Feynman technique)</h2>
      <p>
        The Feynman technique, named after the physicist Richard Feynman, is simple: try to explain a topic in plain language, as if teaching someone younger. Wherever you get stuck or start using jargon you can’t explain, you have found a gap in your understanding.
      </p>
      <p>
        An AI is a good “student” for this, because it can tell you exactly where your explanation was vague or wrong.
      </p>
      <pre>
{`I'm going to explain supply and demand as if to a 12-year-old.
Act as a curious student. After my explanation:
1. Point out anything that is incorrect.
2. Point out anything vague or skipped.
3. Ask me 2 follow-up questions a real student might ask.
Do NOT rewrite the explanation for me.`}
      </pre>
      <p>
        The last line matters. If the AI rewrites your explanation, you will read its version and feel like you understand. Make it give feedback instead, then try again yourself.
      </p>

      <h2>A worked example</h2>
      <p>Here is what a good study exchange looks like, compared with a weak one.</p>
      <h3>Weak: asking for the answer</h3>
      <blockquote>
        <strong>Student:</strong> What is the difference between mitosis and meiosis?<br />
        <strong>AI:</strong> [A neat, complete answer with a table.]
      </blockquote>
      <p>
        The student reads it, nods, and moves on. Two days later, most of it has faded, because they never had to produce it.
      </p>
      <h3>Strong: making the AI check you</h3>
      <blockquote>
        <strong>Student:</strong> I’m going to explain the difference between mitosis and meiosis. Tell me what I got wrong, but don’t give me the full answer.<br />
        <strong>Student:</strong> Mitosis makes two identical cells and is for growth. Meiosis makes four cells and is for reproduction. Both have the same number of chromosomes as the parent.<br />
        <strong>AI:</strong> Your first two points are right. The last sentence has an error: one of the two processes ends with a different chromosome number from the parent cell. Which one, and why does that matter for reproduction?<br />
        <strong>Student:</strong> Meiosis, because the cells have half the chromosomes, so when two combine it goes back to the full number.<br />
        <strong>AI:</strong> Correct. One more: what is “crossing over,” and in which process does it happen?
      </blockquote>
      <p>
        The second student did more work, and that is exactly why they will remember it. The AI acted as a coach, pointing at the mistake without handing over the fix.
      </p>

      <h2>Technique 3: Let the AI build your study plan</h2>
      <p>
        Planning is a great job to hand over, because it is organising, not learning. Give the AI your real constraints and ask for a schedule that includes spaced review.
      </p>
      <pre>
{`My chemistry exam is in 12 days. Topics: atomic structure,
bonding, moles and stoichiometry, acids and bases, organic basics.
I'm weakest at stoichiometry. I can study 90 minutes on weekdays
and 3 hours on weekends.

Make a day-by-day plan that:
- Covers every topic at least 3 times with gaps between reviews
- Spends extra time on stoichiometry
- Starts each session with a short self-quiz on earlier topics
- Leaves the last 2 days for full practice papers`}
      </pre>
      <p>
        Treat the plan as a draft. If it is unrealistic, say so: <em>“This is too much for Tuesday, I have football practice. Move some of it.”</em> A plan you actually follow beats a perfect one you ignore.
      </p>

      <h2>Technique 4: Ask for explanations at the right level</h2>
      <p>
        Sometimes you genuinely do not understand a topic yet, and you need an explanation before you can practise. That is a fair use of AI, as long as you follow it with practice. Ask for the level you need:
      </p>
      <ul>
        <li><em>“Explain integration by parts as if I only understand basic derivatives. Use one simple example, then stop and ask if I want another.”</em></li>
        <li><em>“Give me an everyday analogy for electrical resistance, then tell me where the analogy breaks down.”</em></li>
        <li><em>“I keep confusing ‘affect’ and ‘effect’. Give me a memory trick and five practice sentences to fill in.”</em></li>
      </ul>
      <p>
        Asking for “one example, then stop” keeps the answer short enough to actually absorb. For more on shaping prompts like this, see our <Link href="/blog/prompt-engineering-guide">prompt engineering guide</Link>.
      </p>

      <h2>Technique 5: Practise problems, step by step</h2>
      <p>
        For maths, physics and other problem-based subjects, ask the AI to set problems similar to your homework, then check your working one step at a time.
      </p>
      <blockquote>
        Give me a quadratic equation to solve by factorising, similar difficulty to a Year 10 exam. I’ll send my working one step at a time. Tell me if each step is right before I continue. If I make a mistake, give me a hint, not the answer.
      </blockquote>
      <p>
        Be aware that AI can make arithmetic and logic mistakes, especially in long calculations. If its feedback disagrees with your textbook or your teacher, trust the textbook and ask your teacher. Checking the AI’s reasoning is itself good practice. Our guide on <Link href="/blog/check-ai-answers">how to tell if an AI answer is right</Link> covers this in more detail.
      </p>

      <h2>What not to do</h2>
      <p>
        AI makes it very easy to skip the learning entirely. These habits feel efficient but cost you later:
      </p>
      <ul>
        <li><strong>Copying homework answers.</strong> Homework exists to give you practice. If the AI does it, you get the grade and miss the practice, then struggle in the exam where it actually counts. Many schools also treat submitting AI-written work as yours as academic dishonesty.</li>
        <li><strong>Asking for essays to hand in.</strong> Using AI to brainstorm, outline or give feedback on your draft may be allowed; submitting its text as your own usually is not. Check your school’s rules, and when in doubt, ask your teacher.</li>
        <li><strong>Only reading summaries.</strong> A summary is useful as a map, but it is not studying. Always follow it with questions.</li>
        <li><strong>Trusting every fact.</strong> AI can state wrong facts with full confidence. Check important details, especially dates, formulas and names, against your textbook or class notes.</li>
        <li><strong>Studying with the AI in place of sleep.</strong> No prompt replaces rest. Memory consolidation depends on it.</li>
      </ul>
      <p>
        A good test: after a study session, close the chat and write down what you learned from memory. If you can’t, the AI did the work, not you.
      </p>

      <h2>A quick prompt toolkit</h2>
      <p>Keep these handy and adapt them to any subject:</p>
      <ol>
        <li><strong>Quiz:</strong> <em>“Quiz me on [topic], one question at a time, and explain my mistakes.”</em></li>
        <li><strong>Explain back:</strong> <em>“I’ll explain [topic]. Find errors and gaps, but don’t rewrite it.”</em></li>
        <li><strong>Plan:</strong> <em>“My exam is on [date]. Here are my topics and free time. Make a spaced review plan.”</em></li>
        <li><strong>Simplify:</strong> <em>“Explain [concept] with one simple example, then ask me a question to check I understood.”</em></li>
        <li><strong>Practise:</strong> <em>“Give me a problem like this one. Check my working step by step and give hints, not answers.”</em></li>
        <li><strong>Review mistakes:</strong> <em>“Here are the questions I got wrong last week. Make new questions that test the same ideas.”</em></li>
      </ol>

      <h2>Using DomAI for study</h2>
      <p>
        All of the prompts above work in any AI chat. If you want to try them in <Link href="/chat">DomAI’s free chat</Link>, you do not need an account. A few features suit studying: you can set replies to English, Khmer, Korean, Thai or Vietnamese in Settings, have answers read aloud (handy for reviewing while walking), and speak your answers with the microphone instead of typing, which is close to explaining a topic out loud. Your chats are saved only in your browser on that device, so you can come back to a quiz later, and delete them in settings whenever you like.
      </p>
      <p>
        Whatever tool you use, the principle stays the same. The AI should do the organising and the checking. You should do the remembering and the reasoning. That is the part that shows up on exam day.
      </p>
    </ArticleLayout>
  );
}
