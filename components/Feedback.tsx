
import React, { useState } from 'react';
import { Star, Send, MessageSquareText, CheckCircle, Loader2 } from 'lucide-react';

const Feedback: React.FC = () => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) return;
    setLoading(true);
    // Simulate submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-4 text-center animate-in zoom-in duration-500">
        <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 mb-2">
          <CheckCircle className="w-10 h-10" />
        </div>
        <h3 className="text-xl font-bold">Feedback Received!</h3>
        <p className="text-sm text-gray-500 px-10">Thank you for helping us improve WhatsTools Pro. Your feedback means a lot to us.</p>
        <button 
          onClick={() => setSubmitted(false)}
          className="mt-4 px-8 py-3 bg-whatsapp-green text-white rounded-2xl font-bold shadow-lg shadow-green-500/20 active:scale-95 transition-all"
        >
          Close
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-orange-500 p-8 rounded-3xl text-white space-y-2 relative overflow-hidden shadow-xl shadow-orange-500/20">
        <MessageSquareText className="w-12 h-12 opacity-20 absolute -right-2 -bottom-2 rotate-12" />
        <h3 className="text-xl font-bold">Rate Your Experience</h3>
        <p className="text-xs opacity-80 font-medium">Your feedback directly shapes the future updates of our app.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-[#111111] p-6 rounded-3xl border dark:border-gray-800 space-y-8 shadow-sm">
        <div className="flex flex-col items-center gap-4">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Select Rating</p>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => setRating(star)}
                className="transition-all active:scale-125"
              >
                <Star 
                  className={`w-10 h-10 transition-all ${
                    (hoverRating || rating) >= star 
                    ? 'fill-amber-400 text-amber-400 drop-shadow-sm' 
                    : 'text-gray-200 dark:text-gray-800'
                  }`} 
                />
              </button>
            ))}
          </div>
          <p className="text-xs font-bold text-whatsapp-teal-bg">
            {rating === 1 && "Terrible 😞"}
            {rating === 2 && "Poor 😐"}
            {rating === 3 && "Average 🙂"}
            {rating === 4 && "Great! 😄"}
            {rating === 5 && "Excellent! 😍"}
          </p>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Comments</label>
          <textarea 
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="What do you like or what should we improve?"
            rows={4}
            className="w-full p-4 rounded-2xl border dark:bg-gray-900 dark:border-gray-800 focus:ring-2 focus:ring-orange-500 outline-none transition-all resize-none text-sm"
          />
        </div>

        <button 
          disabled={rating === 0 || loading}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all disabled:opacity-50 active:scale-95 shadow-lg shadow-orange-500/20"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
          {loading ? 'Sending...' : 'Submit Feedback'}
        </button>
      </form>

      <div className="p-6 bg-orange-50 dark:bg-orange-900/10 rounded-3xl border border-orange-100 dark:border-orange-800/50">
        <p className="text-[10px] text-orange-700 dark:text-orange-400 font-bold leading-relaxed text-center">
          "We value every single piece of advice. If you report a bug, we'll try to fix it in the next update!"
        </p>
      </div>
    </div>
  );
};

export default Feedback;
