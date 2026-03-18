import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, CheckCircle, XCircle, Download, LayoutDashboard, Calendar as CalendarIcon } from 'lucide-react';

export default function Results() {
  const navigate = useNavigate();

  return (
    <div className="glass-container">
      <div className="onboarding-wrapper" style={{ alignItems: 'flex-start', padding: '2rem 0' }}>
        
        <div style={{ width: '100%', maxWidth: '1100px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div className="header" style={{ marginBottom: '1rem' }}>
            <div className="title-group">
              <p>Your Personalized Assessment</p>
              <h1>Health Results</h1>
            </div>
            <div className="header-right">
              <button className="btn-secondary" style={{ padding: '0.75rem 1.5rem' }}><Download size={18} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'text-bottom' }}/> Download PDF</button>
              <button className="btn-primary" style={{ padding: '0.75rem 1.5rem' }} onClick={() => navigate('/dashboard')}><LayoutDashboard size={18} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'text-bottom' }}/> Go to Dashboard</button>
            </div>
          </div>

          {/* Top Row: Risk & Metrics */}
          <div className="dashboard-grid-top" style={{ height: 'auto', gridTemplateColumns: '1fr 2fr' }}>
            
            <div className="stat-card pink" style={{ flex: 'none' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div className="small-stat-icon" style={{ background: 'rgba(255,255,255,0.2)' }}><AlertTriangle size={24} color="white"/></div>
                <div className="pill-badge" style={{ background: 'rgba(255,255,255,0.9)', color: '#FF5B89' }}>Action Required</div>
              </div>
              <div style={{ marginTop: '1rem' }}>
                <p className="subtitle" style={{ fontSize: '1rem', opacity: 0.9 }}>Risk Assessment</p>
                <h2 style={{ fontSize: '2.5rem', fontWeight: 700, margin: '0.5rem 0' }}>Pre-Diabetic</h2>
                <p style={{ fontSize: '0.9rem', opacity: 0.9, lineHeight: '1.4' }}>Your HbA1c is 6.1%. Lifestyle changes can reverse this trend.</p>
              </div>
            </div>

            <div className="chart-card" style={{ flex: 'none', background: 'var(--card-white)', color: 'var(--text-main)' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Metrics Summary</h3>
              <div className="activity-list" style={{ gap: '1rem' }}>
                <div className="activity-item" style={{ borderBottom: '1px solid rgba(0,0,0,0.05)', paddingBottom: '0.5rem' }}>
                   <div style={{ flex: 1, color: 'var(--text-muted)' }}>HbA1c Level</div>
                   <div style={{ fontWeight: 600, color: '#f5a623' }}>6.1% (Borderline)</div>
                </div>
                <div className="activity-item" style={{ borderBottom: '1px solid rgba(0,0,0,0.05)', paddingBottom: '0.5rem' }}>
                   <div style={{ flex: 1, color: 'var(--text-muted)' }}>Fasting Glucose</div>
                   <div style={{ fontWeight: 600, color: '#f5a623' }}>110 mg/dL (Elevated)</div>
                </div>
                <div className="activity-item" style={{ borderBottom: '1px solid rgba(0,0,0,0.05)', paddingBottom: '0.5rem' }}>
                   <div style={{ flex: 1, color: 'var(--text-muted)' }}>BMI</div>
                   <div style={{ fontWeight: 600, color: '#34c759' }}>23.5 (Normal)</div>
                </div>
                <div className="activity-item">
                   <div style={{ flex: 1, color: 'var(--text-muted)' }}>Blood Pressure</div>
                   <div style={{ fontWeight: 600, color: '#34c759' }}>120/80 (Optimal)</div>
                </div>
              </div>
            </div>

          </div>

          {/* Middle Row: Foods */}
          <div className="dashboard-grid-bottom" style={{ gridTemplateColumns: '1fr 1fr' }}>
            
            <div className="white-card">
              <div className="panel-header" style={{ marginBottom: '1rem' }}>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><CheckCircle color="#34C759" size={20}/> Suggested Foods</h3>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed rgba(0,0,0,0.1)', paddingBottom: '0.5rem' }}>
                  <span style={{ fontWeight: 500 }}>Leafy Greens (Spinach)</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>2 cups / day</span>
                </li>
                <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed rgba(0,0,0,0.1)', paddingBottom: '0.5rem' }}>
                  <span style={{ fontWeight: 500 }}>Berries</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>1 handful / day</span>
                </li>
                <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed rgba(0,0,0,0.1)', paddingBottom: '0.5rem' }}>
                  <span style={{ fontWeight: 500 }}>Lean Proteins (Chicken, Fish)</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>150g / meal</span>
                </li>
                 <li style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontWeight: 500 }}>Whole Grains (Quinoa)</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>1/2 cup / meal</span>
                </li>
              </ul>
            </div>

            <div className="white-card">
              <div className="panel-header" style={{ marginBottom: '1rem' }}>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><XCircle color="#FF5B89" size={20}/> Foods to Limit</h3>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed rgba(0,0,0,0.1)', paddingBottom: '0.5rem' }}>
                  <span style={{ fontWeight: 500 }}>Refined Carbs (White Bread)</span>
                  <span style={{ color: '#FF5B89', fontSize: '0.9rem' }}>Spikes sugar</span>
                </li>
                <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed rgba(0,0,0,0.1)', paddingBottom: '0.5rem' }}>
                  <span style={{ fontWeight: 500 }}>Sugary Beverages</span>
                  <span style={{ color: '#FF5B89', fontSize: '0.9rem' }}>High GI impact</span>
                </li>
                <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed rgba(0,0,0,0.1)', paddingBottom: '0.5rem' }}>
                  <span style={{ fontWeight: 500 }}>Processed Meats</span>
                  <span style={{ color: '#FF5B89', fontSize: '0.9rem' }}>High sodium/fat</span>
                </li>
                 <li style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontWeight: 500 }}>Potatoes (Mashed/Fried)</span>
                  <span style={{ color: '#FF5B89', fontSize: '0.9rem' }}>Use sweet potatoes</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Bottom Row: 7-Day Meal Plan */}
          <div className="chart-card" style={{ background: 'var(--card-white)', color: 'var(--text-main)', padding: '1.5rem' }}>
             <div className="panel-header" style={{ marginBottom: '1rem' }}>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}><CalendarIcon color="var(--purple-primary)" size={20}/> 7-Day Kickstart Meal Plan</h3>
                <div className="toggle-group" style={{ margin: 0 }}>
                  <div className="toggle-btn active">Week 1</div>
                  <div className="toggle-btn">Week 2</div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.75rem' }}>
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => (
                  <div key={day} style={{ background: 'var(--bg-color)', borderRadius: '12px', padding: '1rem', textAlign: 'center' }}>
                    <div style={{ fontWeight: 600, color: idx === 0 ? 'var(--purple-primary)' : 'var(--text-main)', marginBottom: '0.75rem', borderBottom: '2px solid rgba(0,0,0,0.05)', paddingBottom: '0.5rem' }}>{day}</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.8rem' }}>
                      <div><span style={{color:'var(--text-muted)'}}>B:</span> Oatmeal</div>
                      <div><span style={{color:'var(--text-muted)'}}>L:</span> Chicken Salad</div>
                      <div><span style={{color:'var(--text-muted)'}}>D:</span> Baked Salmon</div>
                    </div>
                  </div>
                ))}
              </div>
          </div>

        </div>
      </div>
    </div>
  );
}
