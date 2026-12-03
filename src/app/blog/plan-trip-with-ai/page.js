import Link from 'next/link';
import ArticleLayout, { articleMetadata, AdSlot } from '../../../components/site/ArticleLayout';

export const metadata = articleMetadata('plan-trip-with-ai');

export default function ArticlePage() {
  return (
    <ArticleLayout slug="plan-trip-with-ai">
      <p style={{ fontSize: 21, color: 'var(--text)' }}>
        Planning a trip usually means hours of switching between maps, blogs, forums and booking sites. An AI chat assistant can’t replace that research completely, but it can turn your scattered ideas into a structured, day-by-day plan in a few minutes, and then help with packing lists and useful phrases. Here is a step-by-step method, with a worked example of a short budget trip to Siem Reap in Cambodia.
      </p>

      <h2>Step 1: Tell the AI what kind of traveller you are</h2>
      <p>
        If you ask “plan a trip to Bangkok”, you get the same famous list everyone gets. The plan only becomes useful when the AI knows your situation. Before you start, write down:
      </p>
      <ul>
        <li><strong>Dates and length</strong>: how many full days you really have, and your arrival and departure times.</li>
        <li><strong>Budget</strong>: a rough daily amount, or just “budget”, “mid-range” or “comfortable”.</li>
        <li><strong>Pace</strong>: do you want to see as much as possible, or have slow mornings and free afternoons?</li>
        <li><strong>Interests</strong>: history, food, nature, markets, photography, nightlife, shopping.</li>
        <li><strong>Who is travelling</strong>: solo, a couple, friends, children, older parents, anyone with limited mobility.</li>
        <li><strong>Constraints</strong>: dietary needs, not wanting early starts, fear of boats, heat sensitivity.</li>
        <li><strong>Where you are staying</strong>, if you know it, so the plan groups nearby places together.</li>
      </ul>
      <p>
        Then put it all into one opening message. A template:
      </p>
      <pre>{`Help me plan a trip.

Destination: [city / region]
Dates: [arrive day + time] to [leave day + time]
Travellers: [who]
Budget: [budget / mid-range / comfortable]
Pace: [relaxed / balanced / packed]
Interests: [list]
Avoid: [things you don't want]
Staying near: [area, if known]

First, ask me up to 5 questions if anything important is missing.
Then suggest a day-by-day plan with morning, afternoon and evening.`}</pre>
      <p>
        The line asking the AI to ask questions first is worth including. It often catches things you forgot, such as whether you will rent a scooter or hire a driver.
      </p>

      <AdSlot />

      <h2>Step 2: Build the day-by-day plan</h2>
      <p>
        The first plan the AI gives you is a draft. Improve it with follow-up messages rather than starting again. Useful follow-ups:
      </p>
      <ul>
        <li>“Day 2 looks too full. Move one activity to day 3 and add a long lunch break.”</li>
        <li>“Group activities by area so we don’t cross the city twice in one day.”</li>
        <li>“Add a rough travel time between each stop.”</li>
        <li>“Mark which activities are outdoors so I can swap them if it rains.”</li>
        <li>“Put the plan in a table with columns: Time, Place, What to do, Notes.”</li>
      </ul>
      <p>
        Leave some empty space in each day. Plans made on paper always look more achievable than they turn out to be in heat, traffic or rain, and some of the best travel moments are unplanned.
      </p>

      <h2>Worked example: 3 budget days in Siem Reap</h2>
      <p>
        Siem Reap is the town closest to the Angkor temple complex, one of the most famous archaeological sites in Southeast Asia. It is a good example because the temples are spread across a large area, the midday heat is strong for much of the year, and a little planning makes a big difference.
      </p>
      <p>Here is the kind of opening prompt a traveller might send:</p>
      <blockquote>
        “Plan 3 full days in Siem Reap for two friends in their twenties on a tight budget. We love history and street food, we don’t mind one early start, and we prefer a balanced pace with a rest in the hottest part of the day. We’re staying near the town centre. Include the Angkor temples, the Old Market area, and a trip to Tonlé Sap lake.”
      </blockquote>
      <p>
        A good AI response would produce something along these lines. Treat it as a shape for the trip, not a set of confirmed facts.
      </p>
      <h3>Day 1: The main temples</h3>
      <ul>
        <li><strong>Very early morning:</strong> sunrise at Angkor Wat, which many visitors consider the highlight of the trip. Then explore the temple itself before the crowds and heat build up.</li>
        <li><strong>Late morning:</strong> the walled city of Angkor Thom, including the Bayon temple with its many carved stone faces.</li>
        <li><strong>Midday:</strong> lunch and a rest back in town or in the shade.</li>
        <li><strong>Late afternoon:</strong> Ta Prohm, the temple famous for huge tree roots growing over its walls.</li>
        <li><strong>Evening:</strong> street food and a walk around the Old Market and the busy streets nearby.</li>
      </ul>
      <h3>Day 2: Lake life and the town</h3>
      <ul>
        <li><strong>Morning:</strong> a trip to Tonlé Sap, the large lake south of town, to see floating or stilted villages. Water levels change a lot between wet and dry seasons, which affects what you can see, so the AI should suggest checking which villages are worth visiting at that time of year.</li>
        <li><strong>Afternoon:</strong> rest, then a museum or cultural centre to learn the history behind what you saw on day 1.</li>
        <li><strong>Evening:</strong> the night markets, and a traditional performance if the budget allows.</li>
      </ul>
      <h3>Day 3: Further temples or a slower day</h3>
      <ul>
        <li><strong>Option A:</strong> temples further out, such as Banteay Srei, known for its detailed pinkish sandstone carvings, often visited by tuk-tuk or with a driver for the day.</li>
        <li><strong>Option B:</strong> a slower day with a cooking class, a bicycle ride through the countryside, and shopping for souvenirs at the Old Market.</li>
      </ul>
      <p>
        From here, the traveller would ask follow-ups: “Which temple pass length makes sense for this plan? Tell me what to check on the official website.” “How do people usually get around the temples on a budget: bicycle, tuk-tuk or e-bike? What are the pros and cons?” “Suggest cheap local dishes to try and how to order them.”
      </p>
      <p>
        Notice what the AI <em>shouldn’t</em> be trusted for here: the current price of the Angkor pass, its opening hours, the dress code rules, or the cost of a tuk-tuk for the day. These change over time. The plan tells you <em>what to look up</em>; official sources tell you the answer.
      </p>

      <h2>Step 3: Make a packing list that fits the trip</h2>
      <p>
        Generic packing lists are long and mostly useless. Ask for one based on your actual plan:
      </p>
      <blockquote>
        “Based on the 3-day Siem Reap plan above, make a packing list for a hot, humid climate with lots of walking and temple visits. Group it into: clothes, health, documents, electronics, and day bag. Keep it to carry-on size.”
      </blockquote>
      <p>
        For a trip like this, a sensible list usually includes light clothing that covers shoulders and knees (many religious sites expect modest dress), comfortable walking shoes, a hat, sunscreen, insect repellent, a refillable water bottle, a small torch or phone light for early starts, and copies of your important documents. Ask the AI to add anything specific to your needs, such as medication or baby supplies.
      </p>

      <h2>Step 4: Learn a few local phrases</h2>
      <p>
        A few words in the local language make everyday moments friendlier, even if you mostly use English. Ask for a short list with pronunciation:
      </p>
      <blockquote>
        “Give me 10 useful Khmer phrases for a tourist: hello, thank you, how much is this, too expensive, not spicy please, where is the toilet, delicious, sorry, yes, no. Show the Khmer script, a simple English pronunciation guide, and when to use each one.”
      </blockquote>
      <p>
        Pronunciation guides written in English letters are only approximate. If your assistant can read text aloud, listen to the phrases, and practise them before you go. Locals will usually appreciate the effort even if your pronunciation isn’t perfect.
      </p>
      <p>
        You can also ask for cultural tips: how people greet each other, how to behave in temples, whether tipping is expected, and how bargaining usually works in markets.
      </p>

      <h2>Step 5: Double-check everything that matters</h2>
      <p>
        This is the most important step. AI assistants learn from text that may be out of date, and they can state wrong details confidently. Use the AI for structure and ideas, then confirm anything with consequences on official or current sources:
      </p>
      <ul>
        <li><strong>Visas and entry rules</strong>: check your government’s travel advice and the destination country’s official immigration website. Rules change and depend on your nationality.</li>
        <li><strong>Ticket prices and rules</strong>: for example, temple passes, national parks and museums. Use the official ticketing website.</li>
        <li><strong>Opening hours and closures</strong>: public holidays, renovations and seasonal schedules can change them.</li>
        <li><strong>Transport</strong>: flight, bus and boat times; confirm with the operator.</li>
        <li><strong>Health requirements and advice</strong>: check official health sources or a travel clinic before you go.</li>
        <li><strong>Safety information</strong>: read your government’s current travel advisory for the area.</li>
        <li><strong>Prices in general</strong>: treat any price the AI mentions as a rough guess, not a quote.</li>
      </ul>
      <p>
        A helpful prompt at the end of planning:
      </p>
      <blockquote>
        “Look at the plan we made. List every fact in it that I should verify on an official source before travelling, such as tickets, hours, visa, transport and health, and say what kind of website I should check for each.”
      </blockquote>

      <h2>Step 6: Keep the plan handy on the road</h2>
      <p>
        Once the plan is ready, ask for a compact version: “Summarise the final plan in a short checklist I can save on my phone.” Save it as a note or screenshot so you have it even without internet. During the trip, you can come back with questions like “It’s raining this afternoon; what indoor alternatives are near the Old Market?” and adjust as you go.
      </p>

      <h2>Summary</h2>
      <p>
        Good AI trip planning comes down to three things: describe yourself clearly, refine the plan through follow-up questions, and verify anything important on official sources. The AI does the organising; you do the checking and the deciding.
      </p>
      <p>
        If you would like to try the prompts in this guide, the <Link href="/chat">DomAI chat</Link> is free and works without an account. Replies can be set to English, Khmer, Korean, Thai or Vietnamese, and can be read aloud, which helps when practising phrases. Like any AI, it can make mistakes, so check the details before you book. You can read more about what it can do on the <Link href="/features">features</Link> page.
      </p>
    </ArticleLayout>
  );
}
