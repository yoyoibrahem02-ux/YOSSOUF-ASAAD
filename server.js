import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import Author from './models/author.js';
import Book from './models/Book.js';

const app = express();

const PORT = Number(process.env.PORT) || 3000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('MONGODB_URI is required');
  process.exit(1);
}

app.use(
  cors({
    origin: CLIENT_ORIGIN,
  })
);
app.use(express.json());

function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

function handleError(res, err) {
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ error: messages.join(', ') });
  }
  if (err.code === 11000) {
    return res.status(409).json({ error: 'Duplicate record already exists' });
  }
  console.error(err);
  return res.status(500).json({ error: 'Internal server error' });
}

app.get('/api/health', async (req, res) => {
  try {
    const state = mongoose.connection.readyState;
    if (state !== 1) {
      return res.status(503).json({ status: 'error', db: 'disconnected' });
    }
    await mongoose.connection.db.admin().ping();
    return res.json({ status: 'ok', db: 'connected' });
  } catch (err) {
    return handleError(res, err);
  }
});

// Authors
app.get('/api/authors', async (req, res) => {
  try {
    const authors = await Author.find().sort({ name: 1 });
    return res.json(authors);
  } catch (err) {
    return handleError(res, err);
  }
});

app.get('/api/authors/:id', async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid author id' });
    }
    const author = await Author.findById(req.params.id);
    if (!author) {
      return res.status(404).json({ error: 'Author not found' });
    }
    return res.json(author);
  } catch (err) {
    return handleError(res, err);
  }
});

app.post('/api/authors', async (req, res) => {
  try {
    const author = await Author.create(req.body);
    return res.status(201).json(author);
  } catch (err) {
    return handleError(res, err);
  }
});

app.patch('/api/authors/:id', async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid author id' });
    }
    const author = await Author.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
      context: 'query',
    });
    if (!author) {
      return res.status(404).json({ error: 'Author not found' });
    }
    return res.json(author);
  } catch (err) {
    return handleError(res, err);
  }
});

app.delete('/api/authors/:id', async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid author id' });
    }
    const bookCount = await Book.countDocuments({ author: req.params.id });
    if (bookCount > 0) {
      return res.status(409).json({ error: 'Cannot delete author with existing books' });
    }
    const deleted = await Author.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Author not found' });
    }
    return res.json({ deleted: true, id: req.params.id });
  } catch (err) {
    return handleError(res, err);
  }
});

// Books
app.get('/api/books', async (req, res) => {
  try {
    const filter = {};
    if (req.query.genre) {
      filter.genre = req.query.genre;
    }
    if (req.query.read !== undefined) {
      if (req.query.read === 'true') filter.read = true;
      else if (req.query.read === 'false') filter.read = false;
      else return res.status(400).json({ error: 'Invalid read query param' });
    }
    if (req.query.author) {
      if (!isValidObjectId(req.query.author)) {
        return res.status(400).json({ error: 'Invalid author query param' });
      }
      filter.author = req.query.author;
    }
    if (req.query.tag) {
      filter.tags = req.query.tag.trim().toLowerCase();
    }

    const books = await Book.find(filter)
      .populate('author', 'name born')
      .sort({ createdAt: -1 });
    return res.json(books);
  } catch (err) {
    return handleError(res, err);
  }
});

app.get('/api/books/:id', async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid book id' });
    }
    const book = await Book.findById(req.params.id).populate('author', 'name born');
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    return res.json(book);
  } catch (err) {
    return handleError(res, err);
  }
});

app.post('/api/books', async (req, res) => {
  try {
    if (!req.body.author || !isValidObjectId(req.body.author)) {
      return res.status(400).json({ error: 'Valid author id is required' });
    }
    const authorExists = await Author.exists({ _id: req.body.author });
    if (!authorExists) {
      return res.status(404).json({ error: 'Author not found' });
    }

    const created = await Book.create(req.body);
    const book = await Book.findById(created._id).populate('author', 'name born');
    return res.status(201).json(book);
  } catch (err) {
    return handleError(res, err);
  }
});

app.patch('/api/books/:id', async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid book id' });
    }

    if (req.body.author !== undefined) {
      if (!isValidObjectId(req.body.author)) {
        return res.status(400).json({ error: 'Invalid author id' });
      }
      const authorExists = await Author.exists({ _id: req.body.author });
      if (!authorExists) {
        return res.status(404).json({ error: 'Author not found' });
      }
    }

    const existing = await Book.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ error: 'Book not found' });
    }

    const nextRead = req.body.read !== undefined ? req.body.read : existing.read;
    const nextRating = req.body.rating !== undefined ? req.body.rating : existing.rating;

    if (!nextRead && nextRating !== null && nextRating !== undefined) {
      return res.status(400).json({
        error: 'rating is only allowed when read is true',
      });
    }

    const updated = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
      context: 'query',
    }).populate('author', 'name born');

    return res.json(updated);
  } catch (err) {
    return handleError(res, err);
  }
});

app.delete('/api/books/:id', async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid book id' });
    }
    const deleted = await Book.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Book not found' });
    }
    return res.json({ deleted: true, id: req.params.id });
  } catch (err) {
    return handleError(res, err);
  }
});

async function start() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server listening on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();