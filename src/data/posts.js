// Blog index. Article bodies live in app/blog/<slug>/page.js.

// Site URL used for canonical links and structured data.
export const SITE_URL = 'https://dom-ai.xyz';

export const posts = [
  {
    slug: 'prompt-engineering-guide',
    title: 'The Ultimate Guide to Prompt Engineering in 2026',
    excerpt: 'Learn the essential techniques to write better prompts and get exactly what you want from AI language models.',
    cat: 'Tutorials & Guides',
    author: 'DomAI Team',
    date: 'May 12, 2026',
    iso: '2026-05-12',
    read: '5 min',
  },
  {
    slug: 'ai-privacy-security',
    title: 'AI, Data Privacy, and Security in 2026',
    excerpt: 'An in-depth look at how conversational AI platforms protect your data and the steps you can take to stay secure.',
    cat: 'Security & Trust',
    author: 'DomAI Security Team',
    date: 'May 10, 2026',
    iso: '2026-05-10',
    read: '6 min',
  },
  {
    slug: 'the-future-of-ai-chat',
    title: 'The Future of AI Chatbots in 2026',
    excerpt: 'Explore how large language models are transforming digital communication, from customer service to personal AI assistants.',
    cat: 'Artificial Intelligence',
    author: 'DomAI Team',
    date: 'March 16, 2026',
    iso: '2026-03-16',
    read: '8 min',
    authorRole: 'AI Innovation Lab',
    authorBio: 'We create cutting‑edge conversational AI tools and publish deep‑dive articles on technology, design, and the future of human-computer interaction.',
  },
  {
    slug: 'gamification-learning',
    title: 'How Gamification Enhances Memory Retention',
    excerpt: 'Explore the science behind turning education into games and how it improves long-term memory retention.',
    cat: 'Education & Science',
    author: 'DomAI Learning Team',
    date: 'March 10, 2026',
    iso: '2026-03-10',
    read: '5 min',
  },
  {
    slug: 'understanding-ai-prompts',
    title: 'Understanding AI Prompts for Beginners',
    excerpt: 'A comprehensive beginner guide on how to talk to conversational AI agents to get the exact output you need.',
    cat: 'Guides & Tutorials',
    author: 'DomAI Tech Team',
    date: 'February 28, 2026',
    iso: '2026-02-28',
    read: '6 min',
  },
  {
    slug: 'ai-in-education',
    title: 'Top 5 Ways Artificial Intelligence is Changing Education',
    excerpt: 'An article discussing the top 5 ways AI is disrupting and improving traditional educational paradigms.',
    cat: 'Industry Insights',
    author: 'DomAI Guest Writer',
    date: 'January 15, 2026',
    iso: '2026-01-15',
    read: '7 min',
  },
];

export const getPost = (slug) => posts.find((p) => p.slug === slug);
