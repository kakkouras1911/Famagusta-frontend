import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

interface QuizForm {
  question: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correct: string;
  difficulty: string;
}

export const AdminPanel: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [contentBody, setContentBody] = useState('');
  const [quizzes, setQuizzes] = useState<QuizForm[]>([
    { question: '', optionA: '', optionB: '', optionC: '', optionD: '', correct: 'A', difficulty: 'easy' }
  ]);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [sections, setSections] = useState<any[]>([]);

  useEffect(() => {
    loadSections();
  }, []);

  const loadSections = async () => {
    try {
      const data = await api.sections.getAll();
      setSections(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Είσαι σίγουρος ότι θέλεις να διαγράψεις αυτή την ενότητα; Αυτή η ενέργεια δεν αναστρέφεται.')) return;
    try {
      await api.admin.deleteSection(id);
      setMessage({ type: 'success', text: 'Η ενότητα διαγράφηκε επιτυχώς.' });
      loadSections();
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Σφάλμα κατά τη διαγραφή.' });
    }
  };

  const addQuiz = () => {
    setQuizzes([...quizzes, { question: '', optionA: '', optionB: '', optionC: '', optionD: '', correct: 'A', difficulty: 'easy' }]);
  };

  const removeQuiz = (index: number) => {
    setQuizzes(quizzes.filter((_, i) => i !== index));
  };

  const updateQuiz = (index: number, field: keyof QuizForm, value: string) => {
    const updated = [...quizzes];
    updated[index] = { ...updated[index], [field]: value };
    setQuizzes(updated);
  };

  const handleSubmit = async () => {
    if (!title || !description || !contentBody) {
      setMessage({ type: 'error', text: 'Συμπλήρωσε τίτλο, περιγραφή και περιεχόμενο.' });
      return;
    }

    const validQuizzes = quizzes.filter(q => q.question && q.optionA && q.optionB && q.optionC && q.optionD);

    setLoading(true);
    setMessage(null);

    try {
      await api.admin.createSection({
        title,
        description,
        imageUrl: imageUrl || null,
        content: [{ title: 'Εισαγωγή', body: contentBody, type: 'text' }],
        quizzes: validQuizzes
      });
      setMessage({ type: 'success', text: 'Το κεφάλαιο δημιουργήθηκε επιτυχώς!' });
      setTitle('');
      setDescription('');
      setImageUrl('');
      setContentBody('');
      setQuizzes([{ question: '', optionA: '', optionB: '', optionC: '', optionD: '', correct: 'A', difficulty: 'easy' }]);
      loadSections();
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Κάτι πήγε στραβά.' });
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '10px 14px',
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    fontSize: '0.95rem',
    marginBottom: '15px',
    boxSizing: 'border-box' as const
  };

  return (
    <div style={{ padding: '30px 20px', maxWidth: '800px', margin: '0 auto' }}>
      <button
        onClick={onBack}
        style={{ marginBottom: '25px', padding: '10px 20px', background: '#fff', color: '#4a5568', border: '1px solid #cbd5e0', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
      >
        ⬅️ Πίσω στο Dashboard
      </button>

      <h1 style={{ color: '#2d3748', marginBottom: '5px' }}> Πίνακας Διαχειριστή</h1>
      <p style={{ color: '#718096', marginBottom: '30px' }}>Δημιουργία νέου εκπαιδευτικού κεφαλαίου</p>

      {message && (
        <div style={{
          padding: '14px 18px',
          borderRadius: '8px',
          marginBottom: '20px',
          background: message.type === 'success' ? '#f0fff4' : '#fff5f5',
          color: message.type === 'success' ? '#276749' : '#9b2c2c',
          border: message.type === 'success' ? '1px solid #9ae6b4' : '1px solid #feb2b2'
        }}>
          {message.text}
        </div>
      )}

      <div style={{ background: 'white', padding: '30px', borderRadius: '16px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', marginBottom: '25px' }}>
        <h3 style={{ marginTop: 0, color: '#1a202c' }}>📚 Στοιχεία Κεφαλαίου</h3>

        <label style={{ fontWeight: 'bold', fontSize: '0.9rem', color: '#4a5568' }}>Τίτλος Κεφαλαίου</label>
        <input style={inputStyle} value={title} onChange={e => setTitle(e.target.value)} placeholder="π.χ. Η Γαστρονομία της Αμμοχώστου" />

        <label style={{ fontWeight: 'bold', fontSize: '0.9rem', color: '#4a5568' }}>Σύντομη Περιγραφή</label>
        <input style={inputStyle} value={description} onChange={e => setDescription(e.target.value)} placeholder="π.χ. Γνωρίστε τις τοπικές γεύσεις και παραδόσεις" />

        <label style={{ fontWeight: 'bold', fontSize: '0.9rem', color: '#4a5568' }}>URL Φωτογραφίας Εξωφύλλου</label>
        <input style={inputStyle} value={imageUrl} onChange={e => setImageUrl(e.target.value)} placeholder="https://..." />
        {imageUrl && (
          <div style={{ marginBottom: '15px', borderRadius: '8px', overflow: 'hidden', height: '150px', backgroundImage: `url(${imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        )}

        <label style={{ fontWeight: 'bold', fontSize: '0.9rem', color: '#4a5568' }}>Εκπαιδευτικό Κείμενο</label>
        <textarea style={{ ...inputStyle, minHeight: '120px', resize: 'vertical' as const }} value={contentBody} onChange={e => setContentBody(e.target.value)} placeholder="Γράψε το εκπαιδευτικό περιεχόμενο της ενότητας..." />
      </div>

      <div style={{ background: 'white', padding: '30px', borderRadius: '16px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', marginBottom: '25px' }}>
        <h3 style={{ marginTop: 0, color: '#1a202c' }}>📝 Ερωτήσεις Quiz</h3>

        {quizzes.map((quiz, index) => (
          <div key={index} style={{ border: '1px solid #e2e8f0', borderRadius: '10px', padding: '20px', marginBottom: '15px', position: 'relative' }}>
            {quizzes.length > 1 && (
              <button
                onClick={() => removeQuiz(index)}
                style={{ position: 'absolute', top: '10px', right: '10px', background: '#fed7d7', color: '#9b2c2c', border: 'none', borderRadius: '6px', padding: '4px 10px', cursor: 'pointer', fontSize: '0.85rem' }}
              >
                ✕ Αφαίρεση
              </button>
            )}

            <label style={{ fontWeight: 'bold', fontSize: '0.85rem', color: '#4a5568' }}>Ερώτηση {index + 1}</label>
            <input style={inputStyle} value={quiz.question} onChange={e => updateQuiz(index, 'question', e.target.value)} placeholder="Κείμενο ερώτησης" />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <input style={inputStyle} value={quiz.optionA} onChange={e => updateQuiz(index, 'optionA', e.target.value)} placeholder="Επιλογή Α" />
              <input style={inputStyle} value={quiz.optionB} onChange={e => updateQuiz(index, 'optionB', e.target.value)} placeholder="Επιλογή Β" />
              <input style={inputStyle} value={quiz.optionC} onChange={e => updateQuiz(index, 'optionC', e.target.value)} placeholder="Επιλογή Γ" />
              <input style={inputStyle} value={quiz.optionD} onChange={e => updateQuiz(index, 'optionD', e.target.value)} placeholder="Επιλογή Δ" />
            </div>

            <div style={{ display: 'flex', gap: '15px', marginTop: '10px' }}>
              <div style={{ flex: 1 }}>
                <label style={{ fontWeight: 'bold', fontSize: '0.85rem', color: '#4a5568' }}>Σωστή Απάντηση</label>
                <select style={inputStyle} value={quiz.correct} onChange={e => updateQuiz(index, 'correct', e.target.value)}>
                  <option value="A">Α</option>
                  <option value="B">Β</option>
                  <option value="C">Γ</option>
                  <option value="D">Δ</option>
                </select>
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ fontWeight: 'bold', fontSize: '0.85rem', color: '#4a5568' }}>Δυσκολία</label>
                <select style={inputStyle} value={quiz.difficulty} onChange={e => updateQuiz(index, 'difficulty', e.target.value)}>
                  <option value="easy">Εύκολο</option>
                  <option value="medium">Μεσαίο</option>
                  <option value="hard">Δύσκολο</option>
                </select>
              </div>
            </div>
          </div>
        ))}

        <button
          onClick={addQuiz}
          style={{ width: '100%', padding: '12px', background: '#edf2f7', color: '#2d3748', border: '1px dashed #cbd5e0', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          ➕ Προσθήκη Ερώτησης
        </button>
      </div>

      <button
        onClick={handleSubmit}
        disabled={loading}
        style={{ width: '100%', padding: '16px', background: loading ? '#cbd5e0' : '#38a169', color: 'white', border: 'none', borderRadius: '10px', fontWeight: 'bold', fontSize: '1.05rem', cursor: loading ? 'not-allowed' : 'pointer' }}
      >
        {loading ? 'Δημιουργία...' : '✅ Δημιουργία Κεφαλαίου'}
      </button>

      <div style={{ background: 'white', padding: '30px', borderRadius: '16px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', marginTop: '30px' }}>
        <h3 style={{ marginTop: 0, color: '#1a202c' }}> Διαχείριση Υπαρχόντων Ενοτήτων</h3>
        {sections.map((section) => (
          <div key={section.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #edf2f7' }}>
            <span style={{ color: '#2d3748' }}>{section.title}</span>
            <button
              onClick={() => handleDelete(section.id)}
              style={{ padding: '6px 14px', background: '#fed7d7', color: '#9b2c2c', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.85rem' }}
            >
              Διαγραφή
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};