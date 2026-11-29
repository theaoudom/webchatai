import Link from 'next/link';

export const metadata = {
  title: 'Frequently Asked Questions - DomAI',
  description: 'Find answers to common questions about DomAI, including how it works, privacy, and features.',
};

const faqs = [
  {
    question: 'What is DomAI?',
    answer: 'DomAI is an advanced, conversational AI platform designed to assist users with learning, writing, coding, and creative tasks. It leverages state-of-the-art language models to provide human-like interactions, educational games, and productivity tools all in one place.'
  },
  {
    question: 'How do I use the chat feature?',
    answer: 'Simply navigate to the "Chat" section from the homepage or navigation menu. Type your query or prompt into the input box and hit send. The AI will analyze your request and generate a comprehensive response in real-time.'
  },
  {
    question: 'Is my data and privacy secure?',
    answer: 'Yes, absolutely. We take user privacy very seriously. We do not sell your personal data to third parties, and conversation logs are only used to maintain context during your active session. For more details, please review our comprehensive Privacy Policy.'
  },
  {
    question: 'Can I use DomAI for programming and coding?',
    answer: 'Yes! DomAI is highly capable of writing code, debugging errors, explaining complex algorithms, and helping you learn new programming languages. It supports popular languages like JavaScript, Python, React, and many more.'
  },
  {
    question: 'Are the educational games free to play?',
    answer: 'Yes, our suite of gamified learning tools, including Memory Cards, Typing Rush, and Vocabulary Flashcards, are completely free to use. We believe in making education accessible and engaging through AI.'
  },
  {
    question: 'How accurate is the information provided by the AI?',
    answer: 'While our AI models are trained on vast amounts of high-quality data, they can occasionally produce incorrect or biased information (known as hallucinations). We always recommend verifying critical factual information, especially for medical, legal, or financial decisions.'
  },
  {
    question: 'Do I need to create an account to use DomAI?',
    answer: 'Currently, you can explore many features of DomAI without creating an account. However, to save your chat history, track your learning progress, and access personalized features, we recommend signing up.'
  },
  {
    question: 'How can I provide feedback or report a bug?',
    answer: 'We value your feedback! You can reach out to our support team through the Contact page. If you encounter any bugs or have suggestions for new features, please do not hesitate to let us know.'
  }
];

export default function FAQPage() {
  return (
    <div className="container page">
      <div className="page-head">
        <p className="eyebrow">FAQ</p>
        <h1>Frequently Asked Questions</h1>
        <p className="lead">Everything you need to know about the product and how it works.</p>
      </div>
      <div className="stack gap3" style={{ maxWidth: 820 }}>
        {faqs.map((faq) => (
          <div className="card" key={faq.question}>
            <h3 style={{ fontSize: 'var(--fs-lg)', marginBottom: 8 }}>{faq.question}</h3>
            <p className="muted">{faq.answer}</p>
          </div>
        ))}
      </div>
      <div className="panel-soft" style={{ textAlign: 'center', padding: '48px 24px', marginTop: 48 }}>
        <h2>Still have questions?</h2>
        <p className="muted" style={{ margin: '10px auto 24px', maxWidth: '52ch' }}>If you cannot find the answer to your question in our FAQ, you can always contact us directly.</p>
        <Link className="btn btn-primary" href="/contact">Contact Support</Link>
      </div>
    </div>
  );
}
