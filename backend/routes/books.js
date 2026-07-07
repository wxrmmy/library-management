const express = require('express');
const router = express.Router();
const Book = require('../models/Book');

// List available books
router.get('/available', async (req, res) => {
  try {
    const books = await Book.find({ status: 'available' });
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// List checked-out books
router.get('/checked-out', async (req, res) => {
  try {
    const books = await Book.find({ status: 'checked-out' });
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all books
router.get('/', async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Check out a book
router.put('/:id/checkout', async (req, res) => {
  try {
    const { checkedOutBy } = req.body;  // NAME ONLY!
    
    if (!checkedOutBy || checkedOutBy.trim().length < 2) {
      return res.status(400).json({ message: 'Name required (2+ chars)' });
    }
    
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    if (book.status === 'checked-out') {
      return res.status(400).json({ message: 'Already checked out' });
    }
    
    // AUTOMATIC 7 DAYS FROM NOW (PERFECT)
    const checkoutDate = new Date();
    const dueDate = new Date(checkoutDate.getFullYear(), 
                           checkoutDate.getMonth(), 
                           checkoutDate.getDate() + 7, 
                           23, 59, 59);
    
    book.status = 'checked-out';
    book.checkedOutBy = checkedOutBy.trim();
    book.dueDate = dueDate;
    
    await book.save();
    
    console.log(`${book.title} → ${book.checkedOutBy} → Due ${dueDate.toLocaleDateString()}`);
    
    res.json({
      success: true,
      message: `Checked out! Due ${dueDate.toLocaleDateString()}`,
      checkoutDate: checkoutDate.toLocaleDateString(),
      dueDate: dueDate.toLocaleDateString(),
      book
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Check in a book
router.put('/:id/checkin', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    if (book.status === 'available') return res.status(400).json({ message: 'Book already available' });
    
    book.status = 'available';
    book.checkedOutBy = '';
    book.dueDate = null;
    const updatedBook = await book.save();
    res.json(updatedBook);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;