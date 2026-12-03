import Link from 'next/link';
import ArticleLayout, { articleMetadata, AdSlot } from '../../../components/site/ArticleLayout';

export const metadata = articleMetadata('learn-coding-with-ai');

export default function ArticlePage() {
  return (
    <ArticleLayout slug="learn-coding-with-ai">
      <p style={{ fontSize: 21, color: 'var(--text)' }}>
        An AI chat assistant can be a patient tutor that never gets tired of “why?” questions. It can also be a shortcut that leaves you unable to write a single line on your own. The difference is entirely in how you use it. This roadmap shows a beginner how to learn programming with an AI helper while still building real skill.
      </p>

      <h2>Step 1: Pick one first language and stick with it</h2>
      <p>
        Beginners lose more time switching languages than learning them. The concepts you learn first (variables, conditions, loops, functions, lists) exist in almost every language, so the “best” first language is simply the one you will keep using. Two sensible choices:
      </p>
      <ul>
        <li><strong>Python</strong> if you are curious about automation, data, scripting or general problem solving. Its syntax is short and reads close to English.</li>
        <li><strong>JavaScript</strong> if you want to build things you can see in a web browser. Every computer already has a browser that runs it, so you can start without installing anything.</li>
      </ul>
      <p>
        If you cannot decide, ask the AI to help you choose, but give it your real situation:
      </p>
      <blockquote>
        “I’m a complete beginner. I have about 5 hours a week, a Windows laptop, and I’d like to eventually build a simple website for my family’s shop. Should I start with Python or JavaScript? Give me one recommendation and two reasons, not a long comparison.”
      </blockquote>
      <p>
        Asking for <em>one</em> recommendation stops you from getting a balanced essay that leaves you exactly where you started.
      </p>

      <h2>Step 2: Follow a simple week-by-week plan</h2>
      <p>
        A plan keeps you moving forward instead of watching endless tutorials. Here is a realistic structure for the first two months, assuming a few hours a week. Adjust the pace to your life; finishing slowly beats quitting fast.
      </p>
      <ol>
        <li><strong>Weeks 1–2: Setup and basics.</strong> Install the language (or open your browser console), print text, store values in variables, do simple maths, read input from the user.</li>
        <li><strong>Weeks 3–4: Decisions and repetition.</strong> <code>if</code>/<code>else</code>, comparison operators, <code>for</code> and <code>while</code> loops. Write small programs like a times-table printer.</li>
        <li><strong>Weeks 5–6: Functions and lists.</strong> Break code into named functions, pass values in and return results, store many items in a list (array) and loop over them.</li>
        <li><strong>Weeks 7–8: A first real project.</strong> Combine everything into one small program you actually care about (ideas below), and fix the bugs along the way.</li>
      </ol>
      <p>
        You can ask an assistant to turn this outline into daily tasks:
      </p>
      <blockquote>
        “I’m learning Python. This week’s topic is loops. Give me 5 small exercises that get slightly harder, one per day, each taking about 30 minutes. Don’t include the solutions. I’ll ask for hints if I get stuck.”
      </blockquote>

      <AdSlot />

      <h2>Step 3: Ask for explanations, not finished code</h2>
      <p>
        This is the most important habit in the whole roadmap. If you ask “write a program that does X”, you get working code and learn almost nothing. Your brain only builds the skill when it does the work. Use the AI as a teacher instead of a ghostwriter.
      </p>
      <h3>Prompts that teach</h3>
      <ul>
        <li>“Explain what a <code>for</code> loop is using an everyday example, then show the smallest possible Python example.”</li>
        <li>“I want to count how many times each word appears in a sentence. Don’t give me the code. Describe the steps in plain English so I can try writing it myself.”</li>
        <li>“Here is my attempt. Don’t rewrite it. Tell me what’s wrong in one or two sentences and give me a hint.”</li>
        <li>“Explain this code line by line as if I’ve been programming for two weeks.”</li>
      </ul>
      <p>
        That last one is very useful when you find code in a tutorial or on a forum. For example, paste this and ask for a line-by-line explanation:
      </p>
      <pre>{`def average(numbers):
    if len(numbers) == 0:
        return 0
    return sum(numbers) / len(numbers)

print(average([4, 8, 15]))`}</pre>
      <p>
        A good explanation will point out why the empty-list check exists: without it, dividing by zero would crash the program. Small details like that are what you are really trying to learn.
      </p>
      <p>
        A helpful trick: tell the assistant at the start of a session what role you want it to play. “For this conversation, act as a coding tutor. Never give me a full solution unless I type ‘show solution’.” Most assistants follow that kind of instruction well, and it saves you from temptation.
      </p>

      <h2>Step 4: Learn to read error messages</h2>
      <p>
        Beginners often see a red error and panic. In reality, error messages are the computer telling you exactly where it got confused. Learning to read them is a core programming skill, not a sign that you have failed.
      </p>
      <p>Most error messages tell you three things:</p>
      <ol>
        <li><strong>The type of error</strong>, such as <code>TypeError</code>, <code>NameError</code> or <code>SyntaxError</code>.</li>
        <li><strong>A short description</strong>, such as “name ‘totl’ is not defined”.</li>
        <li><strong>A location</strong>: the file and line number where the problem was noticed.</li>
      </ol>
      <p>Here is a typical Python example:</p>
      <pre>{`age = input("How old are you? ")
print(age + 1)

# TypeError: can only concatenate str (not "int") to str`}</pre>
      <p>
        The message says you tried to join text (<code>str</code>) with a number (<code>int</code>). That’s because <code>input()</code> always returns text. The fix is <code>int(age) + 1</code>. Before asking AI, try to guess the cause yourself from the message. Then ask: “I think this error means X. Am I right?” Checking your own guess teaches far more than reading an answer.
      </p>

      <h2>Step 5: Debug with AI the right way</h2>
      <p>
        When you are truly stuck, AI can save you hours. But “my code doesn’t work” gets a vague reply. The assistant needs the same information a human helper would. Give it three things: <strong>the code</strong>, <strong>the full error</strong> (or the wrong output), and <strong>what you expected to happen</strong>.
      </p>
      <h3>A debugging prompt template</h3>
      <pre>{`I'm a beginner learning JavaScript.

What I'm trying to do:
[one or two sentences]

My code:
[paste the code]

What happens:
[paste the full error, or describe the wrong output]

What I expected:
[describe the correct result]

Please explain the cause first, then give me a hint.
Only show the corrected code if I ask.`}</pre>
      <h3>Worked example</h3>
      <p>Suppose you wrote this to add up the prices in a shopping cart:</p>
      <pre>{`const prices = [2.5, 4, 1.25];
let total = 0;

for (let i = 0; i <= prices.length; i++) {
  total = total + prices[i];
}

console.log(total); // prints NaN`}</pre>
      <p>
        You paste it with: “I expected 7.75 but it prints NaN.” A good answer explains that <code>i &lt;= prices.length</code> runs one step too far. The array has indexes 0, 1 and 2, so on the last pass <code>prices[3]</code> is <code>undefined</code>, and adding <code>undefined</code> to a number gives <code>NaN</code> (“not a number”). Changing <code>&lt;=</code> to <code>&lt;</code> fixes it.
      </p>
      <p>
        Notice what you learned: what <code>NaN</code> means, how array indexes work, and a very common bug called an “off-by-one error”. Next time you will spot it yourself. That is the goal.
      </p>
      <p>
        One more debugging habit to build alongside AI: add <code>print()</code> or <code>console.log()</code> lines to see what your variables hold at each step. Often you will find the bug before you even finish writing the question.
      </p>

      <h2>Step 6: Build small projects you care about</h2>
      <p>
        Exercises teach syntax; projects teach programming. Pick something small enough to finish in a week or two. Ideas for beginners:
      </p>
      <ul>
        <li><strong>Tip or bill splitter</strong>: enter a total and number of people, print each share.</li>
        <li><strong>Guess the number</strong>: the computer picks a random number and gives “higher/lower” hints.</li>
        <li><strong>To-do list</strong> in the terminal or a simple web page: add, list and remove items.</li>
        <li><strong>Vocabulary quiz</strong>: store word pairs in a list and quiz yourself in random order.</li>
        <li><strong>Expense tracker</strong>: record daily spending and show the weekly total by category.</li>
        <li><strong>Unit converter</strong>: currencies, temperatures or kilograms to pounds.</li>
      </ul>
      <p>
        Use AI to plan, not to build: “I want to make a guess-the-number game in Python. Break it into 5 small steps I can complete one at a time. Don’t write code.” Then work through each step, asking for hints only when needed. When you finish, ask for a code review: “Here’s my finished program. What are two things I could improve, and why?”
      </p>

      <h2>Common pitfalls to avoid</h2>
      <h3>Copying code you don’t understand</h3>
      <p>
        This is the big one. If you paste AI-written code into your project and cannot explain each line, you have not learned it, and you will not be able to fix it when it breaks. A simple rule: <strong>never keep a line of code you couldn’t explain to a friend.</strong> If you do use a generated snippet, ask for a line-by-line explanation, then close it and try to rewrite it from memory.
      </p>
      <h3>Trusting every answer</h3>
      <p>
        AI assistants make mistakes. They sometimes use functions that don’t exist, mix up language versions, or give code that works for the example but fails on other inputs. Always run the code and test it with a few different values, including edge cases like an empty list or zero.
      </p>
      <h3>Skipping the struggle</h3>
      <p>
        Being stuck for ten or fifteen minutes is part of learning. Give yourself that time before asking for help. When you do ask, ask for the smallest hint that will get you moving again.
      </p>
      <h3>Learning only through chat</h3>
      <p>
        Combine AI with other sources: the official documentation for your language, a structured beginner course or book, and actually typing code every week. AI is excellent for filling gaps and answering follow-up questions, but a structured path keeps you from missing fundamentals.
      </p>

      <h2>Putting it together</h2>
      <p>
        Choose one language, follow a steady plan, and treat the AI as a tutor who explains rather than a machine that hands out answers. Read your errors before asking about them, give full context when you debug, and build small projects that matter to you. Progress will feel slow at first, then suddenly you will notice you are fixing bugs on your own.
      </p>
      <p>
        If you want to try the prompts above, you can paste them into the <Link href="/chat">DomAI chat</Link> without creating an account. Code in replies is highlighted and has a copy button, which is handy, but remember the rule about understanding before copying. For more on writing clear requests, see our <Link href="/blog/prompt-engineering-guide">prompt engineering guide</Link>.
      </p>
    </ArticleLayout>
  );
}
