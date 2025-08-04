import React, { useState } from 'react';
import './FeedbackForm.css';

const FeedbackForm = () => {
  const [preview, setPreview] = useState(false);
  const [feedback, setFeedback] = useState({
    name: '',
    email: '',
    feedback: '',
    rating: '1'
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFeedback({
      ...feedback,
      [name]: value
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const confirmationMessage = `Name: ${feedback.name}\nEmail: ${feedback.email}\nFeedback: ${feedback.feedback}\nRating: ${feedback.rating} Star(s)`;
    const isConfirmed = window.confirm(`Please confirm your feedback:\n\n${confirmationMessage}`);
    if (isConfirmed) {
      console.log('Feedback confirmed:', feedback);
      alert('Thank you for your feedback!');
      setPreview(true); // ✅ show preview and hide form
    } else {
      console.log('Feedback not confirmed');
    }
  };

  return (
    <>
      <nav>
        Tell Us What You Think
      </nav>

      {!preview && (
        <form className="feedback-form" onSubmit={handleSubmit}>
          <h2>We'd Love to Hear From You!</h2>
          <p>Please share your feedback with us.</p>

          <input
            type="text"
            name="name"
            value={feedback.name}
            onChange={handleChange}
            placeholder="Your name here..."
            required
          />
          <input
            type="email"
            name="email"
            value={feedback.email}
            onChange={handleChange}
            placeholder="Your email here..."
            required
          />
          <textarea
            name="feedback"
            id="feedback"
            value={feedback.feedback}
            onChange={handleChange}
            placeholder="Your detailed feedback here..."
            required
          ></textarea>

          <div className='rateus'>
            <label>
              Rate Us:
              <select name="rating" value={feedback.rating} onChange={handleChange}>
                <option value="1">1 Star</option>
                <option value="2">2 Stars</option>
                <option value="3">3 Stars</option>
                <option value="4">4 Stars</option>
                <option value="5">5 Stars</option>
              </select>
            </label>
          </div>

          <button type="submit">Submit Feedback</button>
        </form>
      )}

      {preview && (
        <div className="preview">
          <h3>Feedback Preview:</h3>
          <p><strong>Name:</strong> {feedback.name}</p>
          <p><strong>Email:</strong> {feedback.email}</p>
          <p><strong>Feedback:</strong> {feedback.feedback}</p>
          <p><strong>Rating:</strong> {feedback.rating} Star(s)</p>
          <button onClick={() => setPreview(false)} className='edit-button'>Edit Feedback</button>
          <button className='submit-button' onClick={() => {
            // Handle final submission logic here
            setPreview(false);
            console.log('Final feedback submitted:', feedback);
            alert('Thank you for your feedback!');
            feedback.name = '';
            feedback.email = '';
            feedback.feedback = '';
            feedback.rating = '1';
            setFeedback(feedback);
          }}  >Submit Final Feedback</button>

        </div>
      )}
    </>
  );
};

export default FeedbackForm;
