import React from 'react';

interface HomeProps {
  onEnter: () => void;
  onViewFeatures: () => void;
}

export const Home: React.FC<HomeProps> = ({ onEnter }) => {
  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.75)), url(https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1920&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        color: 'white',
        fontFamily: '"Segoe UI", Roboto, Helvetica, Arial, sans-serif'
      }}
    >
      {/* Μίνι Navbar για το Home */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 40px', background: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(10px)' }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' }}>
          📍 <span>Famagusta Smart Tour</span>
        </div>
        <button 
          onClick={onEnter} 
          style={{ padding: '10px 25px', background: '#ff9800', color: 'white', border: 'none', borderRadius: '25px', fontWeight: 'bold', cursor: 'pointer', transition: '0.3s', boxShadow: '0 4px 15px rgba(255,152,0,0.4)' }}
        >
          Είσοδος στην Πλατφόρμα
        </button>
      </header>

      {/* Κύριο Περιεχόμενο */}
      <main style={{ textAlign: 'center', maxWidth: '1000px', margin: '40px auto', padding: '0 20px', flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '20px', textShadow: '2px 4px 10px rgba(0,0,0,0.7)', fontWeight: '800' }}>
          🏛️ Έξυπνος Τουρισμός: Αμμόχωστος
        </h1>
        
        <p style={{ fontSize: '1.3rem', lineHeight: '1.8', color: '#e0e0e0', maxWidth: '800px', margin: '0 auto 40px auto' }}>
          Καλώς ορίσατε στην πιο εξελιγμένη, διαδραστική πλατφόρμα εκμάθησης. Ανακαλύψτε την πλούσια ιστορία, τον πολιτισμό, τα μεσαιωνικά τείχη και τα κρυμμένα αξιοθέατα της Αμμοχώστου μέσα από μια προσαρμοστική εμπειρία στα μέτρα σας.
        </p>

        {/* Πλούσιο Μενού / Πλεονεκτήματα */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '25px', marginTop: '20px' }}>
          <div style={cardStyle}>
            <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>📚</div>
            <h3 style={{  marginBottom: '10px', color: '#ff9800' }}>Εκπαιδευτικό Υλικό</h3>
            <p style={{ fontSize: '0.95rem', color: '#ddd', lineHeight: '1.5' }}>Πλοηγηθείτε σε ενότητες γεμάτες ιστορικές λεπτομέρειες, σπάνιο φωτογραφικό υλικό και πληροφορίες για την πολιτιστική κληρονομιά.</p>
          </div>

          <div style={cardStyle}>
            <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>🧠</div>
            <h3 style={{marginBottom: '10px', color: '#2196f3' }}>Προσαρμοστική Μάθηση</h3>
            <p style={{ fontSize: '0.95rem', color: '#ddd', lineHeight: '1.5' }}>Ο έξυπνος αλγόριθμος αναλύει τις απαντήσεις σας και σας προτείνει μια μοναδική, εξατομικευμένη διαδρομή μάθησης.</p>
          </div>

          <div style={cardStyle}>
            <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>🏆</div>
            <h3 style={{marginBottom: '10px', color: '#4caf50' }}>Έξυπνα Quiz</h3>
            <p style={{ fontSize: '0.95rem', color: '#ddd', lineHeight: '1.5' }}>Αξιολογήστε τις γνώσεις σας, δείτε αναλυτικές επεξηγήσεις σε κάθε ερώτηση και παρακολουθήστε τα στατιστικά προόδου σας.</p>
          </div>
        </div>

        <div style={{ marginTop: '50px' }}>
          <button
            onClick={onEnter}
            style={{
              padding: '18px 45px',
              fontSize: '20px',
              fontWeight: 'bold',
              background: 'linear-gradient(45deg, #ff9800, #ff5722)',
              color: 'white',
              border: 'none',
              borderRadius: '50px',
              cursor: 'pointer',
              boxShadow: '0 6px 20px rgba(255,87,34,0.4)',
              transition: 'transform 0.2s'
            }}
          >
            Ξεκίνα την Περιήγηση →
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer style={{ textAlign: 'center', padding: '20px', background: 'rgba(0,0,0,0.5)', fontSize: '0.9rem', color: '#aaa' }}>
        © 2026 Famagusta Smart Tourism Platform • Σχεδιάστηκε για την Εκπαιδευτική Τεχνολογία
      </footer>
    </div>
  );
};

const cardStyle = {
  background: 'rgba(255, 255, 255, 0.1)',
  padding: '30px 20px',
  borderRadius: '16px',
  backdropFilter: 'blur(8px)',
  border: '1px solid rgba(255,255,255,0.15)',
  boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
  textAlign: 'center' as const,
};