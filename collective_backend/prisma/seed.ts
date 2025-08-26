import { PrismaClient } from '@prisma/client';
// to directly sotre articles to db
const prisma = new PrismaClient();

const BASE_URL = 'http://localhost:3000/uploads';

const articles = [
  {
    title: 'How Innovative Ideas Arise',
    author: 'James Patterson',
    estimatedTime: '1 hr',
    heroImg: 'dm1.png',
    content: 'Exploring the origins of innovative ideas and how they evolve.',
  },
  {
    title: 'Why Facts Don’t Change Our Minds',
    author: 'Leo Tolstoy',
    estimatedTime: '30 min',
    heroImg: 'dm2.png',
    content:
      'An insight into why people hold onto beliefs despite contrary evidence.',
  },
  {
    title: 'The Ultimate Productivity Guide',
    author: 'Charles Dickens',
    estimatedTime: '40 min',
    heroImg: 'dm3.png',
    content: 'A structured approach to boosting efficiency and productivity.',
  },
  {
    title: 'Creativity is a Process, Not an Event',
    author: 'George Orwell',
    estimatedTime: '1 hr 2 min',
    heroImg: 'dm4.png',
    content: 'Understanding how creativity develops over time.',
  },
  {
    title: 'How Experts Figure Out What to Do',
    author: 'J K Rowling',
    estimatedTime: '1 hr',
    heroImg: 'dm5.png',
    content: 'An expert’s guide to decision-making in uncertain situations.',
  },
  {
    title: 'The Surprising Benefits of Boredom',
    author: 'James Joyce',
    estimatedTime: '3 hr',
    heroImg: 'dm1.png',
    content: 'How boredom can lead to greater creativity and innovation.',
  },
  {
    title: 'Learning the Art of Attention',
    author: 'Oscar Wilde',
    estimatedTime: '50 min',
    heroImg: 'dm4.png',
    content: 'Techniques to improve focus and mindfulness.',
  },
  {
    title: 'Absolute Success is Luck',
    author: 'Fyodor Dostoevsky',
    estimatedTime: '1 hr',
    heroImg: 'dm3.png',
    content: 'Analyzing the role of luck in achieving success.',
  },
  {
    title: 'Mastering Deep Work',
    author: 'Cal Newport',
    estimatedTime: '1 hr 15 min',
    heroImg: 'dm2.png',
    content: 'The science behind deep work and how to harness it.',
  },
  {
    title: 'The Science of Sleep',
    author: 'Matthew Walker',
    estimatedTime: '45 min',
    heroImg: 'dm5.png',
    content: 'Understanding sleep’s impact on memory and creativity.',
  },
  {
    title: 'The Secret to Long-Term Motivation',
    author: 'Angela Duckworth',
    estimatedTime: '35 min',
    heroImg: 'dm1.png',
    content: 'How to maintain motivation over the long haul.',
  },
  {
    title: 'Thinking Fast and Slow',
    author: 'Daniel Kahneman',
    estimatedTime: '2 hr',
    heroImg: 'dm4.png',
    content: 'How our minds process information in different ways.',
  },
  {
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    estimatedTime: '1 hr 10 min',
    heroImg: 'dm3.png',
    content:
      'Exploring the relationship between psychology and financial decisions.',
  },
  {
    title: 'Atomic Habits: Small Changes, Big Results',
    author: 'James Clear',
    estimatedTime: '1 hr 20 min',
    heroImg: 'dm2.png',
    content: 'How tiny habits can lead to long-term personal growth.',
  },
  {
    title: 'The Power of Vulnerability',
    author: 'Brené Brown',
    estimatedTime: '55 min',
    heroImg: 'dm5.png',
    content: 'Why embracing vulnerability is key to personal development.',
  },
  {
    title: 'Digital Minimalism',
    author: 'Cal Newport',
    estimatedTime: '1 hr 30 min',
    heroImg: 'dm1.png',
    content: 'A guide to reclaiming your focus in a hyper-distracted world.',
  },
  {
    title: 'The Science Behind Happiness',
    author: 'Sonja Lyubomirsky',
    estimatedTime: '50 min',
    heroImg: 'dm4.png',
    content: 'What research says about the factors influencing happiness.',
  },
  {
    title: 'The Creative Mindset',
    author: 'Austin Kleon',
    estimatedTime: '1 hr',
    heroImg: 'dm3.png',
    content: 'How to foster creativity in daily life.',
  },
  {
    title: 'The Neuroscience of Learning',
    author: 'Barbara Oakley',
    estimatedTime: '1 hr 5 min',
    heroImg: 'dm2.png',
    content: 'How the brain processes new information effectively.',
  },
  {
    title: 'Mastering Emotional Intelligence',
    author: 'Daniel Goleman',
    estimatedTime: '1 hr 25 min',
    heroImg: 'dm5.png',
    content:
      'Why emotional intelligence is essential for personal and professional success.',
  },
];

async function seed() {
  console.log('Seeding database...');

  for (const article of articles) {
    await prisma.article.create({
      data: {
        title: article.title,
        author: article.author,
        estimatedTime: article.estimatedTime,
        heroImg: `${BASE_URL}/${article.heroImg}`, // Converts to full URL
        content: article.content,
      },
    });
  }

  console.log('Seeding completed!');
  await prisma.$disconnect();
}

seed().catch((error) => {
  console.error('Error seeding database:', error);
  prisma.$disconnect();
  process.exit(1);
});
