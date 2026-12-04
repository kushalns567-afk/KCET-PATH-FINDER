import React, { useState, useEffect } from 'react';
import { Star, Send, CheckCircle2, MessageSquareHeart, ChevronDown, Loader2, BarChart3 } from 'lucide-react';
import { feedbackApi } from '../api/client';

const CATEGORIES = [
  { label: '🎯 Accuracy', value: 'accuracy' },
  { label: '🖥️ UI/UX', value: 'ui' },
  { label: '⚡ Performance', value: 'performance' },
  { label: '📊 Data Coverage', value: 'data' },
  { label: '💡 Feature Request', value: 'feature' },
  { label: '🐛 Bug Report', value: 'bug' },
];

const RATING_LABELS = ['', 'Poor', 'Fair', 'Good', 'Great', 'Excellent'];

export default function FeedbackSection({ user }) {
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [error, setError] = useState('');
  const [stats, setStats] = useState(null);

  // Load stats when section is expanded
  useEffect(() => {
    if (expanded && !stats) {
      feedbackApi.stats()
        .then(data => setStats(data.stats))
        .catch(() => {}); // silent fail
    }
  }, [expanded]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!rating) return;
    setError('');
    setSubmitting(true);
    try {
      await feedbackApi.submit({
        rating,
        category: selectedCategory || 'General',
        comment,
        userName: user?.name || undefined,
      });
      setSubmitted(true);
      // Refresh stats after submission
      feedbackApi.stats().then(d => setStats(d.stats)).catch(() => {});
    } catch (err) {
      setError(err.message || 'Failed to submit feedback. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setRating(0);
    setHovered(0);
    setSelectedCategory('');
    setComment('');
    setSubmitted(false);
    setError('');
    setExpanded(false);
  };

  const displayRating = hovered || rating;

  return (
    <section className="feedback-section" aria-label="User Feedback">
      <div className="feedback-inner">
        {/* Header Toggle */}
        <button
          id="feedback-toggle"
          className="feedback-header"
          onClick={() => setExpanded(v => !v)}
          aria-expanded={expanded}
        >
          <div className="feedback-header-left">
            <span className="feedback-icon-wrap">
              <MessageSquareHeart size={18} />
            </span>
            <div>
              <h2 className="feedback-title">Share Your Feedback</h2>
              <p className="feedback-subtitle">
                {stats
                  ? `${stats.total} reviews · ★ ${stats.average} avg`
                  : 'Help us improve KCET Pathfinder for everyone'}
              </p>
            </div>
          </div>
          <ChevronDown
            size={18}
            className="feedback-chevron"
            style={{ transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)' }}
          />
        </button>

        {/* Collapsible Body */}
        <div className={`feedback-body ${expanded ? 'feedback-body--open' : ''}`}>
          {submitted ? (
            <div className="feedback-success">
              <span className="feedback-success-icon">
                <CheckCircle2 size={36} />
              </span>
              <h3 className="feedback-success-title">Thank you! 🎉</h3>
              <p className="feedback-success-msg">
                Your feedback helps us build a better tool for Karnataka students.
              </p>
              <button className="feedback-reset-btn" onClick={handleReset}>
                Submit Another
              </button>
            </div>
          ) : (
            <form className="feedback-form" onSubmit={handleSubmit}>

              {/* Stats Bar (if loaded) */}
              {stats && stats.total > 0 && (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  background: 'rgba(99,102,241,0.08)',
                  border: '1px solid rgba(99,102,241,0.2)',
                  marginBottom: '4px',
                  fontSize: '12px',
                  color: '#a5b4fc'
                }}>
                  <BarChart3 size={14} style={{ color: '#818cf8' }} />
                  <span><strong style={{color:'#e0e7ff'}}>{stats.total}</strong> students rated this</span>
                  <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Star size={13} fill="currentColor" style={{ color: '#fbbf24' }} />
                    <strong style={{color:'#fde68a'}}>{stats.average}</strong> / 5
                  </span>
                </div>
              )}

              {error && (
                <div style={{
                  padding: '8px 12px',
                  borderRadius: '8px',
                  background: 'rgba(239,68,68,0.1)',
                  border: '1px solid rgba(239,68,68,0.3)',
                  color: '#fca5a5',
                  fontSize: '12px'
                }}>
                  {error}
                </div>
              )}

              {/* Star Rating */}
              <div className="feedback-group">
                <label className="feedback-label">Overall Rating</label>
                <div className="feedback-stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      id={`feedback-star-${star}`}
                      className={`feedback-star ${displayRating >= star ? 'feedback-star--active' : ''}`}
                      onMouseEnter={() => setHovered(star)}
                      onMouseLeave={() => setHovered(0)}
                      onClick={() => setRating(star)}
                      aria-label={`Rate ${star} out of 5`}
                    >
                      <Star
                        size={28}
                        fill={displayRating >= star ? 'currentColor' : 'none'}
                        strokeWidth={1.5}
                      />
                    </button>
                  ))}
                  {displayRating > 0 && (
                    <span className="feedback-rating-label">{RATING_LABELS[displayRating]}</span>
                  )}
                </div>
              </div>

              {/* Category */}
              <div className="feedback-group">
                <label className="feedback-label">Category <span className="feedback-optional">(optional)</span></label>
                <div className="feedback-chips">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.value}
                      type="button"
                      id={`feedback-cat-${cat.value}`}
                      className={`feedback-chip ${selectedCategory === cat.value ? 'feedback-chip--active' : ''}`}
                      onClick={() => setSelectedCategory(v => v === cat.value ? '' : cat.value)}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Comment */}
              <div className="feedback-group">
                <label htmlFor="feedback-comment" className="feedback-label">
                  Your Comment <span className="feedback-optional">(optional)</span>
                </label>
                <textarea
                  id="feedback-comment"
                  className="feedback-textarea"
                  rows={4}
                  maxLength={500}
                  placeholder="Tell us what you liked, what could be improved, or report an issue…"
                  value={comment}
                  onChange={e => setComment(e.target.value)}
                />
                <span className="feedback-char-count">{comment.length}/500</span>
              </div>

              {/* Submit */}
              <button
                id="feedback-submit"
                type="submit"
                className={`feedback-submit ${!rating ? 'feedback-submit--disabled' : ''}`}
                disabled={!rating || submitting}
              >
                {submitting ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <>
                    <Send size={15} />
                    <span>Submit Feedback</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
