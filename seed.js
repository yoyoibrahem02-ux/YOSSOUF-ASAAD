import mongoose from 'mongoose';
import Author from './models/author.js';
import Book from './models/Book.js';

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('MONGODB_URI is required');
  process.exit(1);
}

const authorsData = [
  { name: 'George Orwell', born: 1903 },
  { name: 'Ursula K. Le Guin', born: 1929 },
  { name: 'Naguib Mahfouz', born: 1911 },
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    await Book.deleteMany({});
    await Author.deleteMany({});

    const createdAuthors = await Author.insertMany(authorsData);
    const byName = Object.fromEntries(createdAuthors.map((a) => [a.name, a._id]));

    const booksData = [
      {
        title: '1984',
        author: byName['George Orwell'],
        year: 1949,
        genre: 'fiction',
        read: true,
        rating: 5,
        tags: ['dystopia', 'classic'],
      },
      {
        title: 'Animal Farm',
        author: byName['George Orwell'],
        year: 1945,
        genre: 'fiction',
        read: true,
        rating: 4,
        tags: ['satire', 'politics'],
      },
      {
        title: 'The Left Hand of Darkness',
        author: byName['Ursula K. Le Guin'],
        year: 1969,
        genre: 'fantasy',
        read: false,
        rating: null,
        tags: ['sci-fi', 'classic'],
      },
      {
        title: 'Palace Walk',
        author: byName['Naguib Mahfouz'],
        year: 1956,
        genre: 'history',
        read: true,
        rating: 5,
        tags: ['cairo', 'family'],
      },
    ];

    await Book.insertMany(booksData);
    console.log('Seed completed successfully');
  } catch (err) {
    console.error('Seed error:', err);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();