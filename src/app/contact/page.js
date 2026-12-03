import ContactForm from '../../components/site/ContactForm';

export const metadata = {
  alternates: { canonical: '/contact' },
  title: 'Contact Us - DomAI',
  description: 'Questions, feedback or partnership ideas? Get in touch with the DomAI team.',
};

export default function ContactPage() {
  return (
    <div className="container page">
      <div className="grid g2" style={{ gap: 56, alignItems: 'start' }}>
        <div>
          <p className="eyebrow">Contact</p>
          <h1 style={{ margin: '8px 0 12px' }}>Get in touch</h1>
          <p className="lead">Questions, feedback or partnership ideas. We usually reply within a few days.</p>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
