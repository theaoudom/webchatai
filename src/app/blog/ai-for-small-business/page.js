import Link from 'next/link';
import ArticleLayout, { articleMetadata, AdSlot } from '../../../components/site/ArticleLayout';

export const metadata = articleMetadata('ai-for-small-business');

export default function ArticlePage() {
  return (
    <ArticleLayout slug="ai-for-small-business">
      <p style={{ fontSize: 21, color: 'var(--text)' }}>
        If you run a small shop, a café, a market stall or an online store, you are probably the owner, the marketer, the customer service team and the accountant all at once. An AI chat assistant won’t run your business, but it can take the first draft off your hands for many small writing and planning jobs. Here are twelve everyday tasks, with prompts you can copy and adapt.
      </p>

      <h2>Before you start: three rules that make every prompt better</h2>
      <ol>
        <li><strong>Give real details.</strong> The AI knows nothing about your business. Tell it what you sell, who your customers are, where you are, and how you like to sound.</li>
        <li><strong>Say what “done” looks like.</strong> Length, format, language and tone. “Three short options under 40 words each” is much better than “write a post”.</li>
        <li><strong>Always check the result.</strong> AI can get facts wrong or invent details. You are responsible for prices, promises and anything legal. Read every draft before you use it.</li>
      </ol>
      <p>
        A small tip: keep a short “business profile” in your notes and paste it at the start of a conversation. For example: “I run a small family café in a university area. We sell coffee, iced tea, and homemade pastries. Our customers are mostly students and young office workers. Our tone is warm, casual and a little playful.” It saves you repeating yourself.
      </p>

      <AdSlot />

      <h2>1. Product descriptions</h2>
      <p>
        Online marketplaces and social shops need a description for every item, and writing fifty of them is tiring. Give the AI the facts and let it shape the words.
      </p>
      <blockquote>
        “Write a product description for an online shop. Product: handwoven rattan shoulder bag, about 25 cm wide, cotton lining, magnetic clasp, made by local artisans. Customers: young women buying gifts. Write a 2-sentence intro, then 4 bullet points of features. Friendly tone, no exaggerated claims.”
      </blockquote>
      <p>
        Check every measurement and material in the result. If the AI adds a feature you didn’t mention, delete it.
      </p>

      <h2>2. Social media posts</h2>
      <p>
        Ask for several options so you can pick and mix. Mention the platform, because a short caption and a longer post are different jobs.
      </p>
      <blockquote>
        “Write 3 short Facebook captions for our café announcing a new mango smoothie. Under 40 words each, casual and fun, end with a simple call to visit us. Suggest 3 relevant hashtags for each.”
      </blockquote>
      <p>
        You can also plan a whole week: “Suggest a 7-day posting plan for a small bakery, one idea per day, mixing products, behind-the-scenes and customer-focused posts.”
      </p>

      <h2>3. Replying to customer messages</h2>
      <p>
        Difficult messages are where AI helps most, because it stays calm when you might not. Paste the message (remove the customer’s name and phone number) and explain what you are willing to offer.
      </p>
      <blockquote>
        “A customer wrote: ‘My order arrived 4 days late and one cup was broken.’ Write a polite, short reply that apologises, offers to send a replacement cup at no cost, and does not blame the delivery company. Sign it from ‘The team at Lotus Ceramics’.”
      </blockquote>
      <p>
        Only promise what you actually decided. Never let the AI choose your refund policy for you.
      </p>

      <h2>4. Price lists and menus</h2>
      <p>
        Give the AI a messy list and ask it to organise it. This is a formatting job it does well.
      </p>
      <blockquote>
        “Turn this into a clean price list grouped by category (Hot drinks, Cold drinks, Snacks), with item names aligned and prices on the right. Don’t change any prices. Here is the list: [paste your list].”
      </blockquote>
      <p>
        The phrase “don’t change any prices” matters. Afterwards, compare every number with your original list.
      </p>

      <h2>5. Translating menus, signs and notices</h2>
      <p>
        Many businesses serve tourists or customers who speak another language. AI can give you a good first translation of a menu, a “closed for holiday” sign or a returns notice.
      </p>
      <blockquote>
        “Translate this café menu from Khmer into simple English for tourists. Keep dish names in their original form and add a short English description in brackets. Here is the menu: [paste].”
      </blockquote>
      <p>
        For anything customers will rely on, such as allergy information or safety notices, ask a fluent speaker to check it. Machine translation can sound unnatural or miss local meanings, and food names are especially tricky.
      </p>

      <h2>6. Outlining a simple agreement</h2>
      <p>
        You might need a basic agreement with a supplier, a freelance designer or a landlord. AI can help you think through what topics such a document usually covers, so you go into a meeting prepared.
      </p>
      <blockquote>
        “I’m hiring a freelance photographer to take product photos for my online shop. List the main points a simple agreement should cover (such as deliverables, deadlines, payment, usage rights) and the questions I should ask before signing. Plain language.”
      </blockquote>
      <p>
        <strong>Important:</strong> treat this as a checklist, not a finished contract. Laws differ between countries, and a badly written agreement can cause real problems. Have a qualified professional review any contract before you sign it or ask someone else to sign it.
      </p>

      <h2>7. Planning promotions</h2>
      <p>
        AI is a good brainstorming partner when you need ideas for a quiet month or a holiday season.
      </p>
      <blockquote>
        “I run a small phone accessories shop. Sales are slow in the rainy season. Suggest 5 low-cost promotion ideas that don’t require big discounts. For each, give a one-line description and what I’d need to prepare.”
      </blockquote>
      <p>
        Then pick one idea and ask for a step-by-step plan, a poster headline and a social post to announce it. Before committing, work out the cost yourself: AI cannot see your margins.
      </p>

      <h2>8. Summarising customer feedback</h2>
      <p>
        Reviews and comments are full of useful ideas, but reading them all takes time. Copy a batch of reviews (without names) and ask for patterns.
      </p>
      <blockquote>
        “Here are 30 recent customer reviews. Summarise them into: (1) the top 3 things customers like, (2) the top 3 complaints, (3) one practical change I could try this month. Quote short examples for each point. Reviews: [paste].”
      </blockquote>
      <p>
        Asking for quoted examples helps you check that the summary actually reflects what customers said.
      </p>

      <h2>9. Staff schedules</h2>
      <p>
        Scheduling a few part-time staff around opening hours is a puzzle. Describe the rules clearly and ask for a table.
      </p>
      <pre>{`Create a weekly staff schedule as a table.
Opening hours: 7:00–21:00, every day.
We need 2 people on shift at all times, 3 on Saturday and Sunday from 11:00–14:00.
Staff:
- Dara: max 30 hours, not available Monday
- Sophea: max 20 hours, mornings only
- Vuthy: max 40 hours, any time
- Lina: max 25 hours, not available weekends
Shifts should be 4–8 hours long. Show total hours per person at the end.`}</pre>
      <p>
        AI often makes arithmetic or rule mistakes with schedules, so check the totals and make sure every rule is respected. It is still faster than starting from a blank page.
      </p>

      <h2>10. Writing job ads</h2>
      <p>
        A clear job ad attracts better applicants and saves you from answering the same questions.
      </p>
      <blockquote>
        “Write a short job ad for a part-time barista at a small café. Include: duties, schedule (evenings and weekends, about 20 hours a week), what experience is helpful but not required, and how to apply (send a message to our page). Friendly and honest tone. Don’t invent a salary; leave a placeholder.”
      </blockquote>
      <p>
        Make sure the final ad follows local employment rules, for example about what you can and cannot ask applicants.
      </p>

      <h2>11. Emails to suppliers</h2>
      <p>
        Whether you are asking for a quote, chasing a late delivery or negotiating a small discount, a polite, clear message gets better results.
      </p>
      <blockquote>
        “Write a short, polite email to my coffee bean supplier asking if they can offer a better price if I increase my monthly order from 20 kg to 35 kg. Mention we’ve been customers for two years. Keep it under 120 words.”
      </blockquote>

      <h2>12. Explaining things you don’t know yet</h2>
      <p>
        Small business owners constantly meet new topics: a marketplace’s fee structure, how a loyalty card works, what “gross margin” means. AI can explain concepts in simple terms, with examples from your kind of business.
      </p>
      <blockquote>
        “Explain the difference between markup and margin using the example of a t-shirt I buy for 4 dollars and sell for 10. Keep it simple.”
      </blockquote>
      <p>
        For tax, legal or financial decisions, use AI to understand the vocabulary, then speak to an accountant or adviser before acting.
      </p>

      <h2>A worked example: one product, three tasks</h2>
      <p>
        Imagine a small online seller launching a new scented candle. In one conversation she could:
      </p>
      <ol>
        <li>Paste her product facts and ask for a description with 4 bullet points.</li>
        <li>Follow up: “Now write 3 Instagram captions based on that description, under 30 words each.”</li>
        <li>Then: “Translate the description into Khmer and Vietnamese for my regional shop pages.”</li>
      </ol>
      <p>
        Because the conversation keeps context, each step builds on the last. She then reads everything, fixes the burn time the AI got wrong, and asks a Khmer-speaking friend to glance at the translation. The writing took minutes; the checking is still her job, and that is how it should be.
      </p>

      <h2>Keep customer data private</h2>
      <p>
        Don’t paste customers’ full names, phone numbers, addresses or payment details into any AI tool. Replace them with placeholders like “[customer]”. You rarely need personal details to get a good draft.
      </p>

      <h2>Getting started</h2>
      <p>
        Pick the one task on this list that eats most of your week and try it first. You can use any assistant you like. If you want to try with <Link href="/chat">DomAI</Link>, it is free and needs no account, replies can be set to English, Khmer, Lao, Korean or Vietnamese in Settings, and you can speak your request using the microphone if typing on a phone is slow. Your chats are stored only in your browser on that device. For more ways people use it, see our <Link href="/use-cases">use cases</Link> page.
      </p>
    </ArticleLayout>
  );
}
