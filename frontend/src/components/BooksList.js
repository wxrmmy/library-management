import React, { useState, useEffect } from 'react';
import axios from 'axios';
import BookCard from './BookCard';


const BooksList = () => {
  const [books, setBooks] = useState([]);
  const [checkoutForm, setCheckoutForm] = useState({
    checkedOutBy: '',
    dueDate: ''
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      console.log('Fetching books from backend...');
      const response = await axios.get('http://localhost:5000/api/books');
      console.log('Books loaded:', response.data.length);
      setBooks(response.data);
    } catch (error) {
      console.error('Backend Error:', error);
      alert('Backend Error! Is "npm run dev" running in backend?');
    } finally {
      setLoading(false);
    }
  };

  const handleCheckout = async (book) => {
    if (!checkoutForm.checkedOutBy || !checkoutForm.dueDate) {
      alert('Please fill both name and due date!');
      return;
    }
    
    try {
      await axios.put(`http://localhost:5000/api/books/${book._id}/checkout`, checkoutForm);
      fetchBooks();
      alert(`${book.title} checked out to ${checkoutForm.checkedOutBy}!`);
      setCheckoutForm({ checkedOutBy: '', dueDate: '' });
    } catch (error) {
      alert('Checkout failed: ' + (error.response?.data?.message || error.message));
    }
  };

  const handleCheckin = async (book) => {
    try {
      await axios.put(`http://localhost:5000/api/books/${book._id}/checkin`);
      fetchBooks();
      alert(`${book.title} checked in!`);
    } catch (error) {
      alert('Checkin failed: ' + error.response?.data?.message);
    }
  };

  if (loading) {
    return <div className="loading">Loading books from backend...</div>;
  }

  const availableCount = books.filter(b => b.status === 'available').length;
  const checkedOutCount = books.length - availableCount;

  return (
    <div className="books-container">
      {/* Checkout Form */}
      <div className="checkout-section">
        <h2>Checkout Form</h2>
        <div className="form-row">
          <input
            type="text"
            className="form-input"
            placeholder="Full Name"
            value={checkoutForm.checkedOutBy}
            onChange={(e) => setCheckoutForm({ ...checkoutForm, checkedOutBy: e.target.value })}
          />
          <input
            type="date"
            className="form-input"
            value={checkoutForm.dueDate}
            onChange={(e) => setCheckoutForm({ ...checkoutForm, dueDate: e.target.value })}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="stats">
        Available: <strong>{availableCount}</strong> | 
        Checked Out: <strong>{checkedOutCount}</strong> 
        <span className="total-books">Total: {books.length}</span>
      </div>

      {/* Books Grid */}
      <div className="books-grid">
        {books.length === 0 ? (
          <div className="no-books">No books found. Backend running?</div>
        ) : (
          books.map(book => (
            <BookCard
              key={book._id}
              book={book}
              onCheckout={handleCheckout}
              onCheckin={handleCheckin}
              checkoutForm={checkoutForm}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default BooksList;