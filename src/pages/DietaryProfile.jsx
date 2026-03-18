import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Coffee, Apple, Settings, Plus, DollarSign } from 'lucide-react';

export default function DietaryProfile() {
  const navigate = useNavigate();

  return (
    <div className="glass-container" style={{ justifyContent: 'center' }}>
      <div className="onboarding-wrapper" style={{ padding: '2rem 0' }}>
        
        <div className="form-card" style={{ maxWidth: '800px', width: '100%' }}>
          <div className="form-header">
            <h2>Dietary & Allergy Profile</h2>
            <p>Customize your food recommendations safely</p>
          </div>

          <div className="form-grid">
            {/* COLUMN A: Diet & Allergies */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              
              <div className="input-group">
                <label>Diet Type</label>
                <div className="selector-group">
                  <div className="selector-card active" style={{ padding: '0.75rem', fontSize: '0.9rem' }}>Omnivore</div>
                  <div className="selector-card" style={{ padding: '0.75rem', fontSize: '0.9rem' }}>Vegetarian</div>
                  <div className="selector-card" style={{ padding: '0.75rem', fontSize: '0.9rem' }}>Vegan</div>
                </div>
              </div>

              <div className="input-group">
                <label>Allergies (Multi-select)</label>
                <div className="input-field" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', minHeight: '50px', alignItems: 'center' }}>
                  <span className="pill-badge" style={{ background: '#FF5B89', color: 'white' }}>Peanuts &times;</span>
                  <span className="pill-badge" style={{ background: '#FF5B89', color: 'white' }}>Shellfish &times;</span>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-light)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}><Plus size={14}/> Add item</span>
                </div>
              </div>

              <div className="input-group">
                <label>Disliked Foods</label>
                <div className="input-field" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', minHeight: '50px', alignItems: 'center' }}>
                  <span className="pill-badge" style={{ background: 'var(--bd-color)', color: 'var(--text-muted)', border: '1px solid rgba(0,0,0,0.1)' }}>Broccoli &times;</span>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-light)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}><Plus size={14}/> Add item</span>
                </div>
              </div>

              <div className="input-group">
                <label style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Meal Frequency</span>
                  <span style={{color: 'var(--text-muted)'}}>3 meals / day</span>
                </label>
                <input type="range" min="2" max="6" defaultValue="3" className="input-field" style={{ padding: '0', background: 'transparent' }} />
                 <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '-8px' }}>
                  <span>2</span>
                  <span>6</span>
                </div>
              </div>

            </div>

            {/* COLUMN B: Logistics & Constraints */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              
              <div className="input-group">
                <label>Medical Constraints (Exclude foods for)</label>
                <div className="form-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <div className="selector-card active" style={{ padding: '0.75rem', fontSize: '0.85rem' }}>Kidney Issues</div>
                  <div className="selector-card active" style={{ padding: '0.75rem', fontSize: '0.85rem' }}>High BP</div>
                  <div className="selector-card" style={{ padding: '0.75rem', fontSize: '0.85rem' }}>High Cholesterol</div>
                  <div className="selector-card" style={{ padding: '0.75rem', fontSize: '0.85rem' }}>Thyroid</div>
                </div>
              </div>

              <div className="input-group">
                <label>Cooking Habit</label>
                <div className="selector-group">
                  <div className="selector-card active" style={{ padding: '0.75rem', fontSize: '0.9rem' }}>Cook Mostly</div>
                  <div className="selector-card" style={{ padding: '0.75rem', fontSize: '0.9rem' }}>Sometimes</div>
                  <div className="selector-card" style={{ padding: '0.75rem', fontSize: '0.9rem' }}>Eat Out</div>
                </div>
              </div>

              <div className="input-group">
                <label style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Grocery Budget</span>
                  <span style={{color: 'var(--text-muted)'}}>Medium</span>
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <DollarSign size={18} color="var(--text-muted)" />
                  <input type="range" min="1" max="3" defaultValue="2" className="input-field" style={{ padding: '0', background: 'transparent', flex: 1 }} />
                  <div style={{ display: 'flex', flexDirection: 'row', gap: '2px' }}>
                    <DollarSign size={18} color="var(--purple-primary)" />
                    <DollarSign size={18} color="var(--purple-primary)" />
                    <DollarSign size={18} color="var(--purple-primary)" />
                  </div>
                </div>
              </div>

              <div className="input-group">
                <label>Doctor's Diet Notes</label>
                <textarea className="input-field" rows="2" placeholder="e.g. Reduce sodium, limit red meat..." style={{ resize: 'none' }}></textarea>
              </div>

            </div>
          </div>

          <div className="form-actions" style={{ marginTop: '1.5rem' }}>
            <button className="btn-secondary" onClick={() => navigate(-1)}>Back</button>
            <button className="btn-primary" onClick={() => navigate('/results')}>View Profile Results</button>
          </div>

        </div>
      </div>
    </div>
  );
}
