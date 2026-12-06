import SpeakTutor from '../../components/speak/SpeakTutor';

export const metadata = {
  alternates: { canonical: '/speak' },
  title: 'Speak with Dom: Practise Khmer, English, Korean and More Out Loud · DomAI',
  description: 'Free AI speaking practice. Talk out loud with Dom in Khmer, Lao, English, Korean, Japanese, Chinese, French or Spanish, and get every sentence corrected and explained, in English or Khmer.',
};

// No ads on this page (same rule as chat): it is an interactive tool.
export default function SpeakPage() {
  return <SpeakTutor />;
}
