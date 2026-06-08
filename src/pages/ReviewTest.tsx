import React, { useEffect, useState } from 'react';
import { api } from '../services/api';

export const ReviewTest: React.FC<{ testNumber: number; onBack: () => void }> = ({ testNumber, onBack }) => {
  const [quizzes, setQuizzes] = useState<any[]>([]);
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [feedback, setFeedback] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);

  const testTitles: Record<number, string> = {
    1: 'Επαναληπτικό Τεστ 1 — Ιστορία & Μνημεία',
    2: 'Επαναληπτικό Τεστ 2 — Εισβολή & Βαρώσια',
    3: 'Επαναληπτικό Τεστ 3 — Όλες οι Ενότητες'
  }

  useEffect(() => {
    async function loadQuizzes() {
      try {
        const data = await api.quizzes.getReviewTest(testNumber);
        setQuizzes(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadQuizzes();
  }, [testNumber]);

  const handleAnswerSubmit = async () => {
    if (!selectedAnswer) return;
    try {
      const activeQuiz = quizzes[currentQuizIndex];
      const res = await api.quizzes.submitAnswer(activeQuiz.id, selectedAnswer);
      setFeedback(res);
      if (res.correct) {
        const newCorrect = correctCount + 1;
        setCorrectCount(newCorrect);
        setScore(Math.round((newCorrect / quizzes.length) * 100));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const nextQuestion = () => {
    setFeedback(null);
    setSelectedAnswer('');
    setCurrentQuizIndex(prev => prev + 1);
  };

  if (loading) return <p style={{ textAlign: 'center', marginTop: '50px', fontSize: '1.2rem', color: '#666' }}>⏳ Φόρτωση τεστ...</p>;

  return (
    <div style={{ padding: '30px 20px', maxWidth: '850px', margin: '0 auto' }}>
      <button
        onClick={onBack}
        style={{ marginBottom: '25px', padding: '10px 20px', background: '#fff', color: '#4a5568', border: '1px solid #cbd5e0', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}
      >
        ⬅️ Πίσω στο Dashboard
      </button>

      <div style={{ background: '#1a202c', padding: '30px', borderRadius: '16px', marginBottom: '30px', color: 'white' }}>
        <h1 style={{ margin: 0, fontSize: '2rem' }}>📝 {testTitles[testNumber]}</h1>
        <p style={{ margin: '10px 0 0 0', color: '#cbd5e0' }}>Απάντησε σε όλες τις ερωτήσεις για να δεις το αποτέλεσμά σου.</p>
      </div>

      <div style={{ background: '#ffffff', padding: '35px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 10px 25px rgba(0,0,0,0.05)' }}>
        {quizzes.length > 0 && currentQuizIndex < quizzes.length ? (
          <div>
            <div style={{ background: '#f7fafc', padding: '15px 20px', borderRadius: '8px', marginBottom: '20px', borderLeft: '4px solid #3182ce' }}>
              <p style={{ fontWeight: 'bold', color: '#2d3748', margin: 0, fontSize: '1.1rem' }}>
                Ερώτηση {currentQuizIndex + 1} από {quizzes.length}: {quizzes[currentQuizIndex].question}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {['optionA', 'optionB', 'optionC', 'optionD'].map((optKey) => {
                const optionLetter = optKey.replace('option', '');
                const isSelected = selectedAnswer === optionLetter;
                return (
                  <label
                    key={optKey}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '14px 20px',
                      background: isSelected ? '#ebf8ff' : '#fff',
                      border: isSelected ? '2px solid #3182ce' : '1px solid #e2e8f0',
                      borderRadius: '10px',
                      cursor: feedback ? 'not-allowed' : 'pointer',
                      transition: '0.2s',
                      fontWeight: isSelected ? '600' : 'normal',
                      color: isSelected ? '#2b6cb0' : '#4a5568'
                    }}
                  >
                    <input
                      type="radio"
                      name="quiz"
                      value={optionLetter}
                      checked={isSelected}
                      disabled={!!feedback}
                      onChange={e => setSelectedAnswer(e.target.value)}
                      style={{ transform: 'scale(1.2)', cursor: 'pointer' }}
                    />
                    <span>{quizzes[currentQuizIndex][optKey]}</span>
                  </label>
                );
              })}
            </div>

            {!feedback ? (
              <button
                onClick={handleAnswerSubmit}
                disabled={!selectedAnswer}
                style={{
                  marginTop: '25px',
                  width: '100%',
                  padding: '14px',
                  background: selectedAnswer ? '#3182ce' : '#cbd5e0',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: 'bold',
                  fontSize: '1rem',
                  cursor: selectedAnswer ? 'pointer' : 'not-allowed',
                  boxShadow: selectedAnswer ? '0 4px 12px rgba(49,130,206,0.3)' : 'none'
                }}
              >
                Υποβολή Απάντησης
              </button>
            ) : (
              <div style={{
                marginTop: '25px',
                padding: '20px',
                background: feedback.correct ? '#f0fff4' : '#fff5f5',
                borderLeft: feedback.correct ? '5px solid #38a169' : '5px solid #e53e3e',
                borderRadius: '8px'
              }}>
                <h4 style={{ margin: '0 0 8px 0', color: feedback.correct ? '#276749' : '#9b2c2c', fontSize: '1.1rem' }}>
                  {feedback.correct ? '✅ Σωστή Απάντηση!' : '❌ Λάθος Απάντηση'}
                </h4>
                <p style={{ color: '#4a5568', margin: '0 0 15px 0', fontSize: '0.95rem', lineHeight: '1.6' }}>{feedback.explanation}</p>
                <button
                  onClick={nextQuestion}
                  style={{ padding: '10px 24px', background: '#2d3748', color: 'white', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}
                >
                  {currentQuizIndex + 1 === quizzes.length ? '🏁 Ολοκλήρωση' : 'Επόμενη Ερώτηση ➡️'}
                </button>
              </div>
            )}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '30px 0' }}>
            <span style={{ fontSize: '3.5rem' }}>🎉</span>
            <h3 style={{ color: '#38a169', margin: '15px 0 10px 0', fontSize: '1.5rem' }}>Ολοκληρώθηκε!</h3>
            <p style={{ color: '#4a5568', margin: '0 0 10px 0' }}>Το τελικό σου score είναι:</p>
            <p style={{ fontSize: '2.5rem', fontWeight: 'bold', color: score >= 60 ? '#38a169' : '#e53e3e', margin: '0 0 25px 0' }}>{score}%</p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <button
                onClick={() => { setCurrentQuizIndex(0); setFeedback(null); setSelectedAnswer(''); setScore(0); setCorrectCount(0); }}
                style={{ padding: '12px 30px', background: '#3182ce', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer' }}
              >
                🔄 Ξαναπροσπάθησε
              </button>
              <button
                onClick={onBack}
                style={{ padding: '12px 30px', background: '#2d3748', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer' }}
              >
                ⬅️ Επιστροφή
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};