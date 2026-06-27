import React, { useEffect, useState } from 'react';
import { api } from '../services/api';

export const SectionView: React.FC<{ sectionId: number; onBack: () => void }> = ({ sectionId, onBack }) => {
  const [section, setSection] = useState<any>(null);
  const [quizzes, setQuizzes] = useState<any[]>([]);
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [feedback, setFeedback] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [currentDifficulty, setCurrentDifficulty] = useState<string>('easy');
  const [score, setScore] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);

  const getSectionImage = (title: string): string => {
    const cleanTitle = title?.trim();
    if (cleanTitle === "Αμμόχωστος μέσα στους αιώνες") {
      return "https://www.in.gr/wp-content/uploads/2019/08/paraliako-me_6.jpg";
    }
    if (cleanTitle === "Μνημεία & Πολιτιστική Κληρονομιά") {
      return "https://www.ot.gr/wp-content/uploads/2023/04/Famagusta_01-2017_img14_Lala_Mustafa_Pasha_Mosque-1024x682.jpg";
    }
    if (cleanTitle === "Η Εισβολή του 1974") {
      return "https://i1.prth.gr/images/1168x656/2/jpg/files/2022-07-16/EISBOLH2.jpg";
    }
    if (cleanTitle === "Βαρώσια & Η Πόλη Σήμερα") {
      return "https://static.dw.com/image/58574278_1006.webp";
    }
    return "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&w=800&q=80";
  };

  const loadQuizzes = async (difficulty: string) => {
    try {
      setLoading(true);
      const quizData = await api.quizzes.getBySection(sectionId, difficulty);
      setQuizzes(quizData);
      setCurrentQuizIndex(0);
      setFeedback(null);
      setSelectedAnswer('');
      setCurrentDifficulty(difficulty);
      setCorrectCount(0);
      setScore(0);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    async function loadSectionContent() {
      try {
        const sectionData = await api.sections.getById(sectionId);
        const quizData = await api.quizzes.getBySection(sectionId, 'easy');
        setSection(sectionData);
        setQuizzes(quizData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadSectionContent();
  }, [sectionId]);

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

  if (loading) return <p style={{ textAlign: 'center', marginTop: '50px', fontSize: '1.2rem', color: '#666' }}>⏳ Φόρτωση περιεχομένου...</p>;

  return (
    <div style={{ padding: '30px 20px', maxWidth: '850px', margin: '0 auto' }}>
      {/* Κουμπί Επιστροφής */}
      <button
        onClick={onBack}
        style={{ marginBottom: '25px', padding: '10px 20px', background: '#fff', color: '#4a5568', border: '1px solid #cbd5e0', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}
      >
        ⬅️ Πίσω στο Αρχικό Panel
      </button>

      <div style={{
        height: '260px',
        backgroundImage: `linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.5)), url(${getSectionImage(section?.title)})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        borderRadius: '16px',
        display: 'flex',
        alignItems: 'flex-end',
        padding: '30px',
        marginBottom: '30px',
        boxShadow: '0 6px 20px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ color: 'white', margin: 0, fontSize: '2.5rem', textShadow: '2px 2px 8px rgba(0,0,0,0.6)' }}>{section?.title}</h1>
      </div>

      {(section?.title?.trim() === "Η Εισβολή του 1974" || section?.title?.trim() === "Αμμόχωστος μέσα στους αιώνες") && (
        <div style={{ marginBottom: '40px', background: 'white', padding: '20px', borderRadius: '16px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
          <h3 style={{ color: '#2d3748', marginTop: 0, marginBottom: '15px', fontSize: '1.2rem' }}>🎬 Σχετικό Ντοκιμαντέρ / Οπτικοακουστικό Υλικό</h3>
          <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
            <iframe
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
              src={
                section.title.trim() === "Η Εισβολή του 1974"
                  ? "https://www.youtube.com/embed/aKYzmYWezAY?si=pv_Yrbs5Ko-l5GOn"
                  : "https://www.youtube.com/embed/GH4Ve2hWMkg?si=0z6gh5-EOZqGl3kx"
              }
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}

      {/* Εκπαιδευτικό Υλικό */}
      <div style={{ background: 'white', padding: '30px', borderRadius: '16px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', lineHeight: '1.8', fontSize: '1.1rem', color: '#2d3748', marginBottom: '40px' }}>
        {section?.content?.map((c: any) => (
          <div key={c.id} style={{ marginBottom: '25px' }}>
            <p style={{ whiteSpace: 'pre-line' }}>{c.body}</p>
            {c.mediaUrl && <img src={c.mediaUrl} alt="Media" style={{ maxWidth: '100%', borderRadius: '12px', marginTop: '15px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }} />}
          </div>
        )) || <p style={{ color: '#718096', fontStyle: 'italic' }}>Διαβάστε το διαθέσιμο ιστορικό και πολιτισμικό υλικό.</p>}
      </div>

      {/* Badge επιπέδου */}
      <div style={{ marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span style={{
          padding: '6px 16px',
          borderRadius: '20px',
          fontWeight: 'bold',
          fontSize: '0.9rem',
          background: currentDifficulty === 'easy' ? '#c6f6d5' : currentDifficulty === 'medium' ? '#fefcbf' : '#fed7d7',
          color: currentDifficulty === 'easy' ? '#276749' : currentDifficulty === 'medium' ? '#744210' : '#9b2c2c'
        }}>
          {currentDifficulty === 'easy' ? '🟢 Εύκολο Επίπεδο' : currentDifficulty === 'medium' ? '🟡 Μεσαίο Επίπεδο' : '🔴 Δύσκολο Επίπεδο'}
        </span>
        {score > 0 && (
          <span style={{ color: '#718096', fontSize: '0.9rem' }}>
            Τρέχον score: <strong>{score}%</strong>
          </span>
        )}
      </div>

      {/* Quiz Card */}
      <div style={{ background: '#ffffff', padding: '35px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 10px 25px rgba(0,0,0,0.05)' }}>
        <h3 style={{ color: '#1a202c', margin: '0 0 20px 0', fontSize: '1.4rem', display: 'flex', alignItems: 'center', gap: '10px', borderBottom: '2px solid #edf2f7', paddingBottom: '15px' }}>
          📝 Τεστ Αυτοαξιολόγησης
        </h3>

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
            <h3 style={{ color: '#38a169', margin: '15px 0 10px 0', fontSize: '1.5rem' }}>Συγχαρητήρια!</h3>
            <p style={{ color: '#4a5568', margin: '0 0 10px 0' }}>
              Ολοκληρώσατε το {currentDifficulty === 'easy' ? 'εύκολο' : currentDifficulty === 'medium' ? 'μεσαίο' : 'δύσκολο'} επίπεδο!
            </p>
            <p style={{ color: '#718096', margin: '0 0 25px 0', fontSize: '0.95rem' }}>
              Score: <strong>{score}%</strong>
            </p>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              {currentDifficulty === 'easy' && score >= 60 && (
                <button
                  onClick={() => loadQuizzes('medium')}
                  style={{ padding: '12px 30px', background: '#d69e2e', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer' }}
                >
                   Δοκίμασε το μέτριο επίπεδο
                </button>
              )}
              {currentDifficulty === 'easy' && score < 60 && (
                <button
                  onClick={() => loadQuizzes('easy')}
                  style={{ padding: '12px 30px', background: '#3182ce', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer' }}
                >
                  🔄 Ξαναπροσπάθησε
                </button>
              )}
              {currentDifficulty === 'medium' && score >= 80 && (
                <button
                  onClick={() => loadQuizzes('hard')}
                  style={{ padding: '12px 30px', background: '#e53e3e', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer' }}
                >
                   Δοκίμασε το δύσκολο επίπεδο
                </button>
              )}
              {currentDifficulty === 'medium' && score < 80 && (
                <button
                  onClick={() => loadQuizzes('medium')}
                  style={{ padding: '12px 30px', background: '#3182ce', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer' }}
                >
                   Ξαναπροσπάθησε
                </button>
              )}
              {currentDifficulty === 'hard' && (
                <button
                  onClick={() => loadQuizzes('hard')}
                  style={{ padding: '12px 30px', background: '#3182ce', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer' }}
                >
                   Ξαναπροσπάθησε
                </button>
              )}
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