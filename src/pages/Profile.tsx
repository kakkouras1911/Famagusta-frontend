import React, { useEffect, useState } from 'react';
import { api } from '../services/api';

export const Profile: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.progress.getStats()
      .then(data => setStats(data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p style={{ textAlign: 'center', marginTop: '50px', fontSize: '1.2rem', color: '#666' }}>⏳ Φόρτωση στατιστικών προόδου...</p>;

  return (
    <div style={{ padding: '30px 20px', maxWidth: '900px', margin: '0 auto' }}>
      {/* Πίσω Κουμπί */}
      <button 
        onClick={onBack} 
        style={{ marginBottom: '25px', padding: '10px 20px', background: '#fff', color: '#4a5568', border: '1px solid #cbd5e0', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}
      >
        ⬅️ Πίσω στο Dashboard
      </button>
      
      <h2 style={{ color: '#1a202c', marginBottom: '25px', fontSize: '2rem' }}>📊 Η Πρόοδός Μου & Αναλυτικά Στατιστικά</h2>
      
      {/* Grid για τα Κεντρικά Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '40px' }}>
        
        <div style={{ ...statCardStyle, borderTop: '4px solid #4299e1' }}>
          <div style={{ fontSize: '1.8rem', marginBottom: '5px' }}>📝</div>
          <h4 style={{ color: '#718096', margin: '0 0 10px 0', fontWeight: '500' }}>Συνολικές Προσπάθειες</h4>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2d3748', margin: 0 }}>{stats?.totalAttempts || 0}</p>
        </div>

        <div style={{ ...statCardStyle, borderTop: '4px solid #48bb78', background: '#f0fff4' }}>
          <div style={{ fontSize: '1.8rem', marginBottom: '5px' }}>📈</div>
          <h4 style={{ color: '#2f855a', margin: '0 0 10px 0', fontWeight: '500' }}>Ποσοστό Επιτυχίας</h4>
          <p style={{ fontSize: '2.2rem', fontWeight: 'bold', color: '#38a169', margin: 0 }}>{stats?.successRate || 0}%</p>
        </div>

        <div style={{ ...statCardStyle, borderTop: '4px solid #ed8936' }}>
          <div style={{ fontSize: '1.8rem', marginBottom: '5px' }}>🏆</div>
          <h4 style={{ color: '#718096', margin: '0 0 10px 0', fontWeight: '500' }}>Ολοκληρωμένες Ενότητες</h4>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2d3748', margin: 0 }}>{stats?.completedSections || 0}</p>
        </div>

      </div>

      {/* Ενότητα Λαθών (Σημεία που Χρειάζονται Προσοχή) */}
      <h3 style={{ color: '#2d3748', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
        ⚠️ Σημεία που Χρειάζονται Προσοχή (Λάθη)
      </h3>
      
      {stats?.wrongAnswers && stats.wrongAnswers.length > 0 ? (
        <div style={{ background: '#fff5f5', borderRadius: '12px', border: '1px solid #fed7d7', padding: '20px 25px', boxShadow: '0 4px 10px rgba(229,62,62,0.04)' }}>
          <p style={{ color: '#c53030', fontWeight: '500', marginTop: 0, marginBottom: '20px' }}>
            Ο έξυπνος αλγόριθμος εντόπισε τις παρακάτω λανθασμένες απαντήσεις. Σου προτείνουμε να ξαναδιαβάσεις τις αντίστοιχες ενότητες:
          </p>
          
          <ul style={{ listStyleType: 'none', padding: 0, margin: 0 }}>
            {stats.wrongAnswers.map((w: any, idx: number) => (
              <li 
                key={idx} 
                style={{ 
                  background: 'white', 
                  padding: '20px', 
                  borderRadius: '10px', 
                  marginBottom: '15px', 
                  borderLeft: '4px solid #e53e3e',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
                }}
              >
                <div style={{ marginBottom: '6px' }}>
                  <span style={{ fontSize: '0.85rem', background: '#fed7d7', color: '#9b2c2c', padding: '3px 8px', borderRadius: '4px', fontWeight: 'bold' }}>
                    📚 Ενότητα: {w.quiz?.section?.title || 'Γενική'}
                  </span>
                </div>
                <p style={{ margin: '10px 0', fontWeight: '600', color: '#2d3748' }}>
                  ❓ Ερώτηση: <em style={{ fontWeight: 'normal', color: '#4a5568' }}>{w.quiz?.question}</em>
                </p>
                <div style={{ background: '#fff5f5', padding: '8px 12px', borderRadius: '6px', color: '#e53e3e', fontSize: '0.95rem', fontWeight: '500' }}>
                  ❌ Η απάντησή σας: {w.answer}
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div style={{ background: '#f0fff4', border: '1px solid #c6f6d5', padding: '20px', borderRadius: '12px', textAlign: 'center' }}>
          <p style={{ color: '#38a169', fontWeight: 'bold', margin: 0, fontSize: '1.1rem' }}>
            🌟 Φανταστική δουλειά! Δεν έχετε κάνει κανένα λάθος μέχρι στιγμής!
          </p>
        </div>
      )}
    </div>
  );
};

const statCardStyle = {
  background: '#ffffff',
  padding: '25px 20px',
  borderRadius: '12px',
  textAlign: 'center' as const,
  boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
  border: '1px solid #e2e8f0'
};