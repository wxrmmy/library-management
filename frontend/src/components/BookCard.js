import React from 'react';

const BookCard = ({ book, onCheckout, onCheckin, checkoutForm }) => {
  // Fixed overdue logic
  const isOverdue = book.dueDate && new Date(book.dueDate) < new Date();
  
  // Days until due calculation
  const daysUntilDue = book.dueDate ? 
    Math.ceil((new Date(book.dueDate) - new Date()) / (1000 * 60 * 60 * 24)) : 0;

  const handleCheckoutClick = () => {
    if (checkoutForm && checkoutForm.checkedOutBy && checkoutForm.dueDate) {
      onCheckout(book);
    } else {
      alert('Fill checkout form first!');
    }
  };

  return (
    <div className={`book-card ${book.status}`}>
      <h3>{book.title}</h3>
      <p><strong>Author:</strong> {book.author}</p>
      <p><strong>Publisher:</strong> {book.publisher || 'N/A'}</p>
      <p><strong>ISBN:</strong> {book.isbn}</p>
      
      <div className={`status-badge ${book.status} ${isOverdue ? 'overdue' : ''}`}>
        {book.status === 'available' ? 'Available' : 
         isOverdue ? 'OVERDUE' : 'Checked Out'}
      </div>

      {book.status === 'available' ? (
        <button className="btn checkout-btn" onClick={handleCheckoutClick}>
          Check Out
        </button>
      ) : (
        // ✅ INTEGRATED due-info section
        <div className="due-info">
          <p><strong>Checked by:</strong> {book.checkedOutBy}</p>
          <p><strong>Due:</strong> {book.dueDate ? 
            new Date(book.dueDate).toLocaleDateString('en-US', {
              weekday: 'short',
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            }) : 'N/A'
          }</p>
          
          {/* Days counter */}
          {book.dueDate && (
            <p className={`days-counter ${isOverdue ? 'overdue' : ''}`}>
              {isOverdue 
                ? `OVERDUE ${Math.abs(daysUntilDue)} days!`
                : `${daysUntilDue} days remaining`
              }
            </p>
          )}
          
          <button className="btn checkin-btn" onClick={() => onCheckin(book)}>
            Check In
          </button>
        </div>
      )}
    </div>
  );
};

export default BookCard;