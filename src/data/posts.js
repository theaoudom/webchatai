// Blog index. Article bodies live in app/blog/<slug>/page.js.
export const posts = [
  {
    slug: 'the-future-of-ai-chat',
    title: 'The Future of AI Chatbots in 2026',
    excerpt: 'Explore how large language models are transforming digital communication, from customer service to personal AI assistants.',
    cat: 'Artificial Intelligence',
    author: 'DomAI Team',
    date: 'March 16, 2026',
    read: '4 min',
  },
  {
    slug: 'gamification-learning',
    title: 'How Gamification Enhances Memory Retention',
    excerpt: 'Explore the science behind turning education into games and how it improves long-term memory retention.',
    cat: 'Education & Science',
    author: 'DomAI Learning Team',
    date: 'March 10, 2026',
    read: '5 min',
  },
  {
    slug: 'understanding-ai-prompts',
    title: 'Understanding AI Prompts for Beginners',
    excerpt: 'A comprehensive beginner guide on how to talk to conversational AI agents to get the exact output you need.',
    cat: 'Guides & Tutorials',
    author: 'DomAI Tech Team',
    date: 'February 28, 2026',
    read: '6 min',
  },
  {
    slug: 'ai-in-education',
    title: 'Top 5 Ways Artificial Intelligence is Changing Education',
    excerpt: 'An article discussing the top 5 ways AI is disrupting and improving traditional educational paradigms.',
    cat: 'Industry Insights',
    author: 'DomAI Guest Writer',
    date: 'January 15, 2026',
    read: '7 min',
  },
];

export const getPost = (slug) => posts.find((p) => p.slug === slug);
