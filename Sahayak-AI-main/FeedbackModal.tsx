import React, { useState, useEffect } from 'react';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: 'feedback' | 'support';
}

const FeedbackModal: React.FC<FeedbackModalProps> = ({ isOpen, onClose, mode }) => {
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const modalTitle = mode === 'feedback' ? 'Submit Feedback' : 'Contact Support';
  const modalDescription = mode === 'feedback' 
    ? "Have a suggestion or an issue? We'd love to hear from you." 
    : "Need help? Describe the problem you're facing and we'll get back to you.";
  const inputLabel = mode === 'feedback' ? 'Your Feedback' : 'Your Support Query';
  const buttonText = 'Prepare Email';
  
  // Reset state when the modal is opened or mode changes
  useEffect(() => {
    if (isOpen) {
      setMessage('');
      setIsSubmitted(false);
      setError('');
    }
  }, [isOpen, mode]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) {
      setError('Please enter a message before sending.');
      return;
    }
    setError('');
    try {
      const subject = mode === 'feedback' ? 'Feedback for SahayakAI' : 'Support Request for SahayakAI';
      const mailtoLink = `mailto:laggalarakesh8@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
      window.location.href = mailtoLink;
      setIsSubmitted(true);
    } catch (err: any) {
      console.error("Error creating mailto link:", err);
      setError('Could not open your email client. Please copy your message and send it manually.');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 transition-opacity" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="bg-gray-800 rounded-xl shadow-2xl w-full max-w-lg mx-4 p-8 transform transition-all" onClick={e => e.stopPropagation()}>
        <h2 id="modal-title" className="text-2xl font-bold text-white mb-2">{modalTitle}</h2>
        <p className="text-gray-400 mb-6">{modalDescription}</p>

        {isSubmitted ? (
          <div className="text-center py-8">
            <h3 className="text-xl font-semibold text-green-400 mb-2">Thank You!</h3>
            <p className="text-gray-300 mb-6">Your email application is opening. Please click 'Send' in your email client to complete the request.</p>
            <button
              onClick={onClose}
              className="px-6 py-2 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-colors"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <p className="bg-red-900/50 text-red-300 p-3 rounded-md text-sm">{error}</p>}
            <div>
              <label htmlFor="feedback-message" className="text-sm font-medium text-gray-300 block mb-2">{inputLabel}</label>
              <textarea
                id="feedback-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={6}
                className="w-full p-3 bg-gray-900 border border-gray-700 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-gray-200"
                placeholder="Please describe your feedback or issue in detail..."
                required
              />
            </div>
            <div className="flex justify-end space-x-4 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2 bg-gray-600 text-white font-bold rounded-full hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 disabled:bg-gray-600 transition-colors"
              >
                {buttonText}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default FeedbackModal;