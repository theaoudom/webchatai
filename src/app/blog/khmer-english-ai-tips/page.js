import Link from 'next/link';
import ArticleLayout, { articleMetadata, AdSlot } from '../../../components/site/ArticleLayout';

export const metadata = articleMetadata('khmer-english-ai-tips');

export default function ArticlePage() {
  return (
    <ArticleLayout slug="khmer-english-ai-tips">
      <p style={{ fontSize: 21, color: 'var(--text)' }}>
        Many Cambodians move between Khmer and English all day: Khmer with family, English in class or at work, and a mix of both in chat messages. AI assistants can work in both languages, but they do not handle them equally well, and knowing the differences helps you get better answers. This guide covers when to write in each language, how to translate safely, and what to watch out for.
      </p>

      <h2>Why language choice matters with AI</h2>
      <p>
        Large language models learn from huge amounts of text found online and in books. There is far more English text available than Khmer text, so most AI models are generally stronger in English. They tend to give more detailed, more accurate and more natural answers when the conversation is in English.
      </p>
      <p>
        That does not mean Khmer does not work. Modern models can read and write Khmer, and for many everyday tasks the results are useful. But you will usually notice more awkward phrasing, more mistakes with rare words, and occasionally a sentence that does not quite make sense. It is honest to say that quality varies from model to model and from topic to topic, so the best approach is to test it on your own tasks.
      </p>
      <p>
        Khmer also has some features that can make it harder for software in general. Words are usually written without spaces between them, the script uses stacked consonants and vowel signs, and there are several ways to spell some words. None of this stops an AI from understanding you, but it is one reason why Khmer output can feel less polished.
      </p>

      <AdSlot />

      <h2>When to write in Khmer, and when in English</h2>
      <h3>Good reasons to use Khmer</h3>
      <ul>
        <li><strong>You think more clearly in Khmer.</strong> A clear question in Khmer is better than a confusing one in English.</li>
        <li><strong>The output is for Khmer readers.</strong> A message to your parents, a notice for a community group, or a social media post for Cambodian customers.</li>
        <li><strong>The topic is local.</strong> Questions about Cambodian culture, Khmer proverbs or local phrases are often easier to express in Khmer.</li>
        <li><strong>You are practising your own Khmer writing</strong> and want feedback on it.</li>
      </ul>
      <h3>Good reasons to use English</h3>
      <ul>
        <li><strong>Technical topics.</strong> Programming, science, engineering and many university subjects use English terms that may not have common Khmer equivalents.</li>
        <li><strong>You need the most detailed answer possible.</strong> Long explanations and step-by-step reasoning are generally stronger in English.</li>
        <li><strong>The output will be in English anyway</strong>, such as a CV, a scholarship application or an email to a foreign company.</li>
        <li><strong>You want to practise English.</strong> Writing your questions in English is free daily practice.</li>
      </ul>
      <p>
        A useful middle path: <strong>ask in whichever language is easiest for you, and choose the reply language separately.</strong> You can write your question in Khmer and ask for the answer in English, or the opposite.
      </p>

      <h2>Choosing the reply language</h2>
      <p>
        Most AI chats will answer in the language you write in. If you want a different language, say it clearly at the start or end of your message:
      </p>
      <blockquote>
        Please answer in Khmer. Explain how compound interest works, with a simple example in riel.
      </blockquote>
      <blockquote>
        I will ask in Khmer, but please reply in simple English so I can practise reading.
      </blockquote>
      <p>
        Some tools also have a setting for this. In <Link href="/chat">DomAI’s chat</Link>, for example, you can set replies to English, Khmer, Korean, Thai or Vietnamese in Settings, so you don’t have to repeat the instruction every time. Whatever tool you use, if a reply comes back in the wrong language, just ask again: <em>“Please repeat that answer in Khmer.”</em>
      </p>

      <h2>Mixing Khmer and English</h2>
      <p>
        Many people naturally mix languages, for example writing a Khmer sentence with English words like “deadline,” “report” or “meeting.” AI models usually handle this well, because mixed text is common online. You do not need to force everything into one language.
      </p>
      <p>
        <strong>Romanised Khmer</strong> (Khmer written with Latin letters, as many people type in chat apps) is harder. There is no single standard spelling, so the same word can be typed in several ways, and an AI may misread it or guess wrongly. If an answer seems unrelated to your question, try writing the key words in Khmer script or in English instead.
      </p>

      <h2>Translating carefully</h2>
      <p>
        Translation is one of the most common uses of AI, and it is often helpful. But a translation that reads smoothly can still be wrong. A few habits make it safer.
      </p>
      <h3>Give context</h3>
      <p>
        The same sentence can be translated differently depending on who it is for. Tell the AI:
      </p>
      <pre>
{`Translate this into Khmer. Context: it's a message from a
shop owner to customers announcing new opening hours.
Use polite, natural Khmer that a Cambodian customer would
find normal - not word-for-word.

Text: "From 1 June, we will open at 8am and close at 9pm,
seven days a week. Thank you for your support!"`}
      </pre>
      <h3>Ask for the level of politeness you need</h3>
      <p>
        Khmer has different words and forms depending on who you are speaking to, such as an elder, a monk, a friend or a customer. AI does not always choose the right one. Tell it who the reader is, and if the result matters, ask a native speaker you trust to read it.
      </p>
      <h3>Check with a back-translation</h3>
      <p>
        A simple test: after translating into Khmer, open a new chat and ask the AI to translate the Khmer back into English. If the meaning has changed, the first translation probably has a problem. This does not catch everything, but it catches many big mistakes.
      </p>

      <h2>Worked example: a translation that needs checking</h2>
      <p>Imagine someone asks for a quick translation for a sign:</p>
      <blockquote>
        <strong>Prompt:</strong> Translate to English: a short Khmer notice saying the office is closed on Monday for a public holiday, and customers should come back on Tuesday.<br />
        <strong>AI:</strong> “The office is closed on Monday for the national holiday. Please come back Tuesday.”
      </blockquote>
      <p>
        This looks fine, but there are things to check before printing it:
      </p>
      <ul>
        <li>Did the original say “public holiday,” or a specific festival name? The AI may have generalised it.</li>
        <li>Is the date right? If the Khmer notice gave a date, make sure the weekday and date still match.</li>
        <li>Is the tone right for a sign? You might prefer: “Closed Monday for the public holiday. We reopen on Tuesday. Thank you.”</li>
      </ul>
      <p>
        A follow-up prompt helps: <em>“List anything in the original text that you weren’t sure how to translate.”</em> Models will often point out words they found ambiguous if you ask.
      </p>

      <h2>Checking names, places and dates</h2>
      <p>
        Names are where AI translation goes wrong most quietly. Khmer names and place names are romanised in different ways (for example, the same province name may appear with different spellings on different maps and documents). An AI might choose a spelling that is different from the one on your passport, ID card or official records.
      </p>
      <ul>
        <li><strong>For your own name</strong>, always use the spelling from your official documents, not the AI’s version.</li>
        <li><strong>For places</strong>, check the spelling used by the official source you are writing for, such as a government website, a university or a map you trust.</li>
        <li><strong>For dates</strong>, be careful with the Khmer lunar calendar and Buddhist Era years. Ask the AI to show both the original and the converted date, and confirm it with a calendar.</li>
        <li><strong>For facts about Cambodia</strong>, such as laws, fees, office hours or procedures, AI information may be outdated or simply wrong. Check with the relevant office or an official website.</li>
      </ul>

      <h2>Typing Khmer on your phone</h2>
      <p>
        Both Android phones and iPhones let you add a Khmer keyboard in the keyboard or language settings, and you can switch between Khmer and English with the globe or language key. Some keyboard apps also support voice typing in Khmer, which can be faster for long questions. Menus and option names differ between phone models, so look under “Languages” or “Keyboards” in your settings.
      </p>
      <p>
        One practical tip: text written with old, non-Unicode Khmer fonts can turn into strange symbols when copied into other apps, including AI chats. If you paste Khmer and the AI seems confused, check that the text displays correctly in the chat box first. Standard Unicode Khmer, which modern phone keyboards produce, is what AI tools expect.
      </p>
      <p>
        In DomAI you can also tap the microphone and speak your request instead of typing. How well speech recognition understands Khmer depends on your device and browser, so try a short sentence first and read what was recognised before sending.
      </p>

      <h2>Honest limits</h2>
      <p>To use AI well in Khmer, it helps to be realistic:</p>
      <ul>
        <li>Answers in Khmer may contain more grammar mistakes and unnatural wording than answers in English.</li>
        <li>AI may not know recent Cambodian news, local prices or new regulations.</li>
        <li>It can misunderstand slang, regional expressions and romanised Khmer.</li>
        <li>It may sound confident even when it is wrong, in any language. Our guide on <Link href="/blog/check-ai-answers">how to tell if an AI answer is right</Link> explains how to check.</li>
        <li>For official documents, legal papers or anything that will be signed, use a qualified human translator.</li>
      </ul>

      <h2>Prompts to copy</h2>
      <ul>
        <li><em>“Explain this in simple Khmer, then give me the key English terms in brackets so I can learn them.”</em></li>
        <li><em>“Check my English email for grammar mistakes. Explain each correction briefly in Khmer.”</em></li>
        <li><em>“Translate this into natural Khmer for an older relative. Use polite language.”</em></li>
        <li><em>“Give me three ways to say this in English: formal, neutral and casual.”</em></li>
        <li><em>“Which words in this translation were you unsure about?”</em></li>
      </ul>
      <p>
        On Telegram, the DomAI bot (@get_domai_bot) can translate a message when you reply to it with <strong>/translate</strong>. As always, read the result before you forward it. Used with a little care, an AI assistant can be a useful bridge between Khmer and English, as long as you remain the final judge of what sounds right.
      </p>
    </ArticleLayout>
  );
}
