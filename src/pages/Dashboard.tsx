import React, { useEffect, useState } from 'react';
import { api } from '../services/api';

export const Dashboard: React.FC<{ onSelectSection: (id: number) => void; onViewStats: () => void; onSelectReview: (testNumber: number) => void }> = ({ onSelectSection, onViewStats, onSelectReview }) => {
  const [sections, setSections] = useState<any[]>([]);
  const [recommendations, setRecommendations] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const getSectionImage = (section: any): string => {
  if (section.imageUrl) {
    return section.imageUrl;
  }
  const cleanTitle = section.title?.trim();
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
  useEffect(() => {
    async function loadDashboardData() {
      try {
        const sectionsData = await api.sections.getAll();
        const adaptiveData = await api.adaptive.getRecommendations();
        setSections(sectionsData);
        setRecommendations(adaptiveData);
      } catch (err) {
        console.error('Σφάλμα κατά τη φόρτωση των δεδομένων', err);
      } finally {
        setLoading(false);
      }
    }
    loadDashboardData();
  }, []);

  if (loading) return <p style={{ textAlign: 'center', marginTop: '50px', fontSize: '1.2rem', color: '#666' }}>⏳ Φόρτωση Εκπαιδευτικής Πλατφόρμας...</p>;

  return (
    <div style={{ padding: '40px 20px', maxWidth: '1100px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', borderBottom: '2px solid #e2e8f0', paddingBottom: '20px' }}>
        <div>
          <h1 style={{ color: '#2d3748', margin: 0, fontSize: '2.2rem' }}>Κεντρικός Πίνακας Μάθησης</h1>
          <p style={{ color: '#718096', marginTop: '5px' }}>Εξερευνήστε την κατεχόμενη πόλη μας και δοκιμάστε τις γνώσεις σας.</p>
        </div>
        <button onClick={onViewStats} style={{ padding: '12px 24px', background: '#2db757', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', boxShadow: '0 4px 12px rgba(45,183,87,0.2)' }}>
          📊 Δες την Πρόοδό σου
        </button>
      </div>

      {recommendations && (
        <div style={{ background: '#ebf8ff', padding: '20px', borderRadius: '12px', marginBottom: '40px', borderLeft: '6px solid #3182ce', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          <h3 style={{ color: '#2b6cb0', margin: '0 0 10px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>🎯 Προτεινόμενη Διαδρομή Μάθησης</h3>
          <p style={{ color: '#2d3748', fontSize: '1.05rem' }}>
            Το τρέχον ποσοστό επιτυχίας σου είναι <strong>{recommendations.overallSuccessRate}%</strong>. 
            Με βάση αυτό, το ιδανικό επίπεδο για σένα είναι: <span style={{ background: '#3182ce', color: 'white', padding: '3px 8px', borderRadius: '4px', fontSize: '0.9rem' }}>{recommendations.suggestedDifficulty}</span>
          </p>
          
          <h4 style={{ color: '#2b6cb0', marginBottom: '10px', marginTop: '20px' }}>Προτεινόμενες Ενέργειες:</h4>
          <ul style={{ listStyleType: 'none', padding: 0 }}>
            {recommendations.recommendations.slice(0, 2).map((rec: any, idx: number) => (
              <li key={idx} style={{ background: 'white', padding: '12px 15px', borderRadius: '8px', marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid #e2e8f0' }}>
                <div>
                  <strong style={{ color: '#2d3748' }}>{rec.title}</strong> — <span style={{ color: '#4a5568' }}>{rec.message}</span>
                </div>
                <button onClick={() => onSelectSection(rec.sectionId)} style={{ padding: '6px 14px', fontSize: '13px', background: '#3182ce', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>Μετάβαση</button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <h2 style={{ color: '#2d3748', marginBottom: '20px', fontSize: '1.75rem' }}> Εκπαιδευτικές Ενότητες</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '25px' }}>
        {sections.map((section) => (
          <div key={section.id} style={{ border: '1px solid #e2e8f0', borderRadius: '12px', background: '#fff', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column' }}>
            
        <div style={{ 
          height: '180px', 
          backgroundImage: `url(${getSectionImage(section)})`, 
          backgroundSize: 'cover', 
          backgroundPosition: 'center' 
        }} />
            
            <div style={{ padding: '20px', flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ color: '#1a202c', margin: '0 0 10px 0', fontSize: '1.4rem' }}>{section.title}</h3>
                <p style={{ color: '#4a5568', lineHeight: '1.6', fontSize: '0.95rem' }}>{section.description || 'Εξερευνήστε το πλούσιο περιεχόμενο, την ιστορία και τα μνημεία αυτής της μοναδικής ενότητας.'}</p>
              </div>
              <button 
                onClick={() => onSelectSection(section.id)} 
                style={{ marginTop: '20px', width: '100%', padding: '12px', background: '#3182ce', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem', transition: '0.2s' }}
              >
                Έναρξη Ενότητας
              </button>
            </div>
          </div>
        ))}
      </div>

      <h2 style={{ color: '#2d3748', marginTop: '50px', marginBottom: '20px', fontSize: '1.75rem' }}>🔄 Επαναληπτικά Τεστ</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        {[
          { 
            number: 1, 
            title: 'Τεστ 1', 
            description: 'Ιστορία & Μνημεία', 
            color: '#3182ce',
            image: 'https://th.bing.com/th/id/OIP.86bez_i4I_eehpHFuMipmAHaFj?w=212&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3'
          },
          { 
            number: 2, 
            title: 'Τεστ 2', 
            description: 'Εισβολή & Βαρώσια', 
            color: '#e53e3e',
            image: 'https://th.bing.com/th/id/OIP.Y2vP5vWnYm3ZLSrJ3O678wHaEU?w=269&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3'
          },
          { 
            number: 3, 
            title: 'Τεστ 3', 
            description: 'Όλες οι Ενότητες', 
            color: '#38a169',
            image: 'https://th.bing.com/th/id/OIP.xm__6xLHnfJGX59dAmoHBQHaFj?w=245&h=184&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3'
          },
        ].map((test) => (
          <div key={test.number} style={{ border: '1px solid #e2e8f0', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div style={{ 
              height: '180px', 
              backgroundImage: `url(${test.image})`, 
              backgroundSize: 'cover', 
              backgroundPosition: 'center' 
            }} />
            <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <h3 style={{ color: '#1a202c', margin: '0 0 8px 0', fontSize: '1.3rem' }}>{test.title}</h3>
              <p style={{ color: '#4a5568', margin: '0 0 20px 0', fontSize: '0.95rem' }}>{test.description}</p>
              <button 
                onClick={() => onSelectReview(test.number)}
                style={{ width: '100%', padding: '12px', background: test.color, color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem', transition: '0.2s' }}
              >
                Έναρξη Τεστ
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};