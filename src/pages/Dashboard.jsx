import React, { useState } from 'react';
import {
  Home, Activity, Coffee, ArrowRightCircle,
  Stethoscope, Settings, Bell, Search, ChevronDown,
  Droplets, AlertCircle, HeartPulse, PieChart, Info
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer
} from 'recharts';
import '../index.css';

const glucoseData = [
  { name: 'Jan', value: 105 },
  { name: 'Feb', value: 112 },
  { name: 'Mar', value: 108 },
  { name: 'Apr', value: 110 },
  { name: 'May', value: 125 },
  { name: 'Jun', value: 120 },
  { name: 'Jul', value: 115 },
  { name: 'Aug', value: 130 },
  { name: 'Sep', value: 118 },
  { name: 'Oct', value: 122 },
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="dashboard-wrapper">
      {/* LEFT SIDEBAR */}
      <div className="sidebar">
        <div className="sidebar-icon">
          <Droplets size={32} color="white" />
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1rem' }}>
          <div className={`sidebar-icon ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}><Home size={24} /></div>
          <div className={`sidebar-icon ${activeTab === 'log' ? 'active' : ''}`} onClick={() => setActiveTab('log')}><Activity size={24} /></div>
          <div className={`sidebar-icon ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}><Settings size={24} /></div>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="main-content">
        {/* Header */}
        <div className="header">
          <div className="title-group">
            <p>Primary</p>
            <h1>Dashboard</h1>
          </div>
          <div className="header-right">
            <div className="search-box">
              <Search size={20} color="var(--text-light)" />
              <input type="text" placeholder="Search" />
            </div>
            <img src="https://i.pravatar.cc/150?img=68" alt="Profile" className="user-profile" />
          </div>
        </div>

        {/* Top Grid */}
        <div className="grid-12">
          {/* Main Chart */}
          <div className="chart-card card col-8">
            <div className="chart-header">
              <h2 className="chart-title">Glucose Overview</h2>
              <div className="dropdown-badge">
                Monthly <ChevronDown size={16} />
              </div>
            </div>

            <div style={{ flex: 1, width: '100%', position: 'relative', marginTop: '-1rem' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={glucoseData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ffffff" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#ffffff" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'rgba(255,255,255,0.7)', fontSize: 13, fontWeight: 500}} />
                  <Tooltip
                    contentStyle={{ background: 'rgba(255,255,255,0.95)', borderRadius: '16px', border: 'none', color: '#5A459D', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}
                    itemStyle={{ color: '#5A459D', fontWeight: 600 }}
                  />
                  <Area type="monotone" dataKey="value" stroke="#ffffff" strokeWidth={4} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
              <div className="highlight-point" style={{ left: '60%', top: '25%' }}>
                <div style={{width: 14, height: 14, background: '#FF5B89', borderRadius: '50%', border: '3px solid white', position: 'absolute', top: -7}}></div>
                110 mg/dL
                <span>Apr</span>
              </div>
            </div>

            <div className="chart-stats-row">
              <div className="stat-col">
                <h4>Avg Glucose</h4>
                <h3>118 <span style={{fontSize:'1rem'}}>mg/dL</span></h3>
                <p>April</p>
              </div>
              <div className="stat-col">
                <h4>Fasting Avg</h4>
                <h3>102 <span style={{fontSize:'1rem'}}>mg/dL</span></h3>
                <p>April</p>
              </div>
              <div className="stat-col">
                <h4>Target</h4>
                <h3>100 <span style={{fontSize:'1rem'}}>mg/dL</span></h3>
                <p>April</p>
              </div>
            </div>
          </div>

          {/* Right Small Cards */}
          <div className="top-cards-stack col-4">
            <div className="stat-card violet">
              <div style={{display:'flex', justifyContent:'space-between'}}>
                <div className="small-stat-icon"><Activity size={28} color="white"/></div>
                <div className="circle-btn"><ArrowRightCircle size={20} color="white"/></div>
              </div>
              <div className="stat-card-bottom" style={{marginTop:'0'}}>
                <div>
                  <h3>Daily Log</h3>
                  <p className="subtitle">Track today's reading</p>
                </div>
              </div>
            </div>

            <div className="stat-card pink">
              <div style={{display:'flex', justifyContent:'space-between'}}>
                <div className="small-stat-icon"><HeartPulse size={28} color="white"/></div>
                <div className="circle-btn"><ArrowRightCircle size={20} color="white"/></div>
              </div>
              <div className="stat-card-bottom" style={{marginTop:'0'}}>
                <div>
                  <p className="subtitle" style={{marginBottom: '0.25rem'}}>HbA1c</p>
                  <h2>6.5 <span style={{fontSize:'1.1rem'}}>%</span></h2>
                </div>
                 <div style={{textAlign:'right'}}>
                   <p className="subtitle" style={{marginBottom: '0.25rem'}}>Weight</p>
                   <h3>72 kg</h3>
                 </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Grid */}
        <div className="grid-12">
          <div className="card col-4">
            <div className="card-icon-wrapper"><Coffee size={28} /></div>
            <h3>Meal Log</h3>
            <p>Track food intake</p>
            <div className="progress-header"><span>Calories</span><span>65%</span></div>
            <div className="progress-bar-bg"><div className="progress-fill green" style={{width: '65%'}}></div></div>
            <div className="card-footer">
              <span>1300 / 2000 kcal</span>
              <div className="pill-badge" style={{background: 'rgba(52, 199, 89, 0.1)', color: '#34C759'}}>on track</div>
            </div>
          </div>

          <div className="card col-4">
             <div className="card-icon-wrapper" style={{background: '#FF5B89', boxShadow: 'var(--shadow-pink)'}}><Activity size={28} /></div>
             <h3>Exercise</h3>
             <p>Duration & Type</p>
             <div className="progress-header"><span>Daily Goal</span><span>45%</span></div>
             <div className="progress-bar-bg"><div className="progress-fill pink" style={{width: '45%'}}></div></div>
             <div className="card-footer">
               <span>20 / 45 mins</span>
               <div className="pill-badge">keep going</div>
             </div>
          </div>

          <div className="card col-4">
             <div className="card-icon-wrapper" style={{background: '#6B55B8', boxShadow: 'var(--shadow-purple)'}}><Droplets size={28} /></div>
             <h3>Water Intake</h3>
             <p>Hydration goal</p>
             <div className="progress-header"><span>Cups</span><span>75%</span></div>
             <div className="progress-bar-bg"><div className="progress-fill blue" style={{width: '75%'}}></div></div>
             <div className="card-footer">
               <span>6 / 8 cups</span>
               <div className="pill-badge" style={{background: 'rgba(0, 122, 255, 0.1)', color: '#007AFF'}}>almost there</div>
             </div>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="right-panel">
        <div>
          <div className="panel-header">
            <h2>Activity Logs</h2>
            <span className="view-all">View All</span>
          </div>

          <div className="activity-list">
            <div className="activity-item">
              <div className="activity-icon-area"><Activity size={22} /></div>
              <div className="activity-details">
                <h4>Fasting Glucose</h4>
                <p>98 mg/dL • 7:00 AM</p>
              </div>
              <div className="activity-action"><ArrowRightCircle size={18}/></div>
            </div>
            
            <div className="activity-item">
              <div className="activity-icon-area" style={{color: '#FF5B89', backgroundColor: 'rgba(255, 91, 137, 0.1)'}}><Coffee size={22} /></div>
              <div className="activity-details">
                <h4>Post Lunch</h4>
                <p>140 mg/dL • 2:30 PM</p>
              </div>
              <div className="activity-action"><ArrowRightCircle size={18}/></div>
            </div>

            <div className="activity-item">
              <div className="activity-icon-area" style={{color: '#34C759', backgroundColor: 'rgba(52, 199, 89, 0.1)'}}><Info size={22} /></div>
              <div className="activity-details">
                <h4>Medication</h4>
                <p>Taken ✅ • 8:00 AM</p>
              </div>
              <div className="activity-action"><ArrowRightCircle size={18}/></div>
            </div>

            <div className="activity-item">
              <div className="activity-icon-area" style={{color: '#F5A623', backgroundColor: 'rgba(245, 166, 35, 0.1)'}}><Droplets size={22}/></div>
              <div className="activity-details">
                <h4>Hydration</h4>
                <p>Water Intake • 1:00 PM</p>
              </div>
              <div className="activity-action"><ArrowRightCircle size={18}/></div>
            </div>
            
             <div className="activity-item">
              <div className="activity-icon-area" style={{color: '#8068C6', backgroundColor: 'rgba(128, 104, 198, 0.1)'}}><AlertCircle size={22} /></div>
              <div className="activity-details">
                <h4>Symptom</h4>
                <p>Slight headache</p>
              </div>
              <div className="activity-action"><ArrowRightCircle size={18}/></div>
            </div>
          </div>
        </div>

        <div className="doctor-visit-card" style={{marginTop: 'auto'}}>
          <div className="visit-header">
            <h3><Stethoscope size={20} style={{marginRight: '8px', color: 'var(--purple-primary)'}}/>Doctor Visits</h3>
            <span className="view-all">Logs</span>
          </div>
          <div className="visit-info">
            <div className="visit-icon"><Bell size={22}/></div>
            <div className="visit-text">
              <h4>Dr. Sarah Jenkins</h4>
              <p>Endocrinologist • Oct 12</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
