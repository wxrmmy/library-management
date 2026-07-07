const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const Book = require('./models/Book');

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// ─── MongoDB Atlas Connection ───────────────────────────────────────────────
// Connection string is stored in .env as MONGODB_URI
// Format: mongodb+srv://<username>:<password>@<cluster>.mongodb.net/librarydb?retryWrites=true&w=majority
//
// Atlas setup checklist:
//   1. Network Access → Add IP → Allow from Anywhere (0.0.0.0/0)
//   2. Database Access → create a user with readWrite permissions
//   3. Connect → Drivers → copy the connection string into .env
// ────────────────────────────────────────────────────────────────────────────
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB Atlas Connected'))
  .catch(err => console.log('MongoDB Error:', err));

// SEED DATA - 10 books
const seedData = async () => {
  const books = [
    { title: 'A Little Life',  author: 'Hanya Yanagihara', publisher: 'Penguin Random House',  isbn: '9780385539258' },
    { title: 'The Bell Jar',   author: 'Sylvia Plath',     publisher: 'Heinemann',              isbn: '9780060174903' },
    { title: 'Frankenstein',   author: 'Mary Shelley',     publisher: 'Mavor & Jones',          isbn: '9780141439471' },
    { title: 'The Hobbit',     author: 'J.R.R. Tolkien',   publisher: 'George Allen & Unwin',   isbn: '9780547928227' },
    { title: 'Dracula',        author: 'Bram Stoker',      publisher: 'Archibald Constable',    isbn: '9780141439525' },
    { title: 'Scar Tissue',    author: 'Anthony Kiedis',   publisher: 'Hachette Books',         isbn: '9781401301011' },
    { title: 'Einstein',       author: 'Walter Isaacson',  publisher: 'Simon & Schuster',       isbn: '9780743264747' },
    { title: 'Brave New World',author: 'Aldous Huxley',    publisher: 'Chatto & Windus',        isbn: '9780060850524' },
    { title: 'Perfume',        author: 'Patrick Süskind',  publisher: 'Diogenes Verlag',        isbn: '9780375725845' },
    { title: 'Metamorphosis',  author: 'Franz Kafka',      publisher: 'Bantam Classics',        isbn: '9780553213690' }
  ];

  try {
    await Book.deleteMany({});
    await Book.insertMany(books);
    console.log('10 Books Seeded!');
  } catch (error) {
    console.log('Seed Error:', error);
  }
};

// Routes
app.use('/api/books', require('./routes/books'));

// Seed on startup
seedData();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server: http://localhost:${PORT}`));