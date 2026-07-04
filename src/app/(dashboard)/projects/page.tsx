'use client';
import { useState, useEffect } from 'react';
import Topbar from '@/components/layout/Topbar';
import { getProjects } from '@/app/actions/projectActions';
import { Briefcase, Plus, Users, Calendar, X, CheckCircle } from 'lucide-react';

const STATUS_CONFIG: Record<string, { color: string; bg: string }> = {
  'In Progress': { color: '#2563EB', bg: 'rgba(37,99,235,0.12)' },
  'Completed': { color: '#10B981', bg: 'rgba(16,185,129,0.12)' },
  'Planning': { color: '#8B5CF6', bg: 'rgba(139,92,246,0.12)' },
  'On Hold': { color: '#F59E0B', bg: 'rgba(245,158,11,0.12)' },
};
const PRI_CLASS: Record<string, string> = {
  'Critical': 'badge-critical', 'High': 'badge-high', 'Medium': 'badge-medium', 'Low': 'badge-low'
};

export default function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState<any | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [projects, setProjects] = useState<any[]>([]);

  useEffect(() => {
    getProjects().then(data => {
      setProjects(data.map(p => ({
        ...p,
        team: p.team ? JSON.parse(p.team) : [],
        milestones: p.milestones ? JSON.parse(p.milestones) : [],
        id: p.projectId
      })));
    });
  }, []);

  return (
    <div>
      <Topbar title="Project Management" subtitle="IT projects, tasks, milestones, and team collaboration" />
      <div className="page-container">

        <div className="grid-4" style={{ marginBottom: 24 }}>
          {[
            { label: 'Total Projects', value: projects.length, color: '#2563EB', icon: <Briefcase size={18} /> },
            { label: 'In Progress', value: projects.filter(p => p.status === 'In Progress').length, color: '#F59E0B', icon: <Briefcase size={18} /> },
            { label: 'Completed', value: projects.filter(p => p.status === 'Completed').length, color: '#10B981', icon: <CheckCircle size={18} /> },
            { label: 'Team Members', value: [...new Set(projects.flatMap(p => p.team))].length, color: '#8B5CF6', icon: <Users size={18} /> },
          ].map((s, i) => (
            <div key={i} className="stat-card" style={{ '--accent-color': s.color } as React.CSSProperties}>
              <div className="stat-icon-wrap" style={{ background: `${s.color}18` }}><span style={{ color: s.color }}>{s.icon}</span></div>
              <div><div className="stat-value">{s.value}</div><div className="stat-label">{s.label}</div></div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 20 }}>
          <button className="btn btn-primary" onClick={() => setShowCreate(true)}><Plus size={14} /> New Project</button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {projects.map(project => (
            <div key={project.id} className="card" onClick={() => setSelectedProject(project)} style={{ cursor: 'pointer', borderLeft: `3px solid ${STATUS_CONFIG[project.status]?.color || '#2563EB'}` }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12, flexWrap: 'wrap', gap: 10 }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>{project.id}</div>
                    <span className={`badge ${PRI_CLASS[project.priority]}`}>{project.priority}</span>
                    <span style={{ padding: '2px 8px', borderRadius: 10, fontSize: 11.5, fontWeight: 600, background: STATUS_CONFIG[project.status]?.bg, color: STATUS_CONFIG[project.status]?.color }}>
                      {project.status}
                    </span>
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>{project.name}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', maxWidth: 600 }}>{project.description}</div>
                </div>
                <div style={{ textAlign: 'right', minWidth: 120 }}>
                  <div style={{ fontSize: 28, fontWeight: 800, color: STATUS_CONFIG[project.status]?.color || '#2563EB' }}>{project.progress}%</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Progress</div>
                </div>
              </div>

              <div className="progress-bar" style={{ marginBottom: 14 }}>
                <div className="progress-fill" style={{ width: `${project.progress}%`, background: `linear-gradient(90deg, ${STATUS_CONFIG[project.status]?.color || '#2563EB'}, ${STATUS_CONFIG[project.status]?.color || '#2563EB'}88)` }} />
              </div>

              <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', fontSize: 12, color: 'var(--text-secondary)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <Users size={12} />Manager: <strong style={{ color: 'var(--text-primary)' }}>{project.manager}</strong>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <Calendar size={12} />
                  {project.startDate} → {project.endDate}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <Users size={12} />Team: {project.team.join(', ')}
                </div>
              </div>

              <div style={{ marginTop: 12, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {project.milestones.map((m: string, i: number) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '3px 10px', borderRadius: 10, background: m.includes('✓') ? 'rgba(16,185,129,0.1)' : 'rgba(255,255,255,0.05)', border: `1px solid ${m.includes('✓') ? 'rgba(16,185,129,0.25)' : 'var(--border-color)'}`, fontSize: 11.5, color: m.includes('✓') ? '#10B981' : 'var(--text-muted)' }}>
                    {m.includes('✓') ? <CheckCircle size={10} /> : <div style={{ width: 6, height: 6, borderRadius: '50%', border: '1.5px solid currentColor' }} />}
                    {m.replace(' ✓', '')}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="modal modal-lg" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <div style={{ fontSize: 12, color: 'var(--accent-blue)', fontWeight: 600 }}>{selectedProject.id}</div>
                <div className="modal-title">{selectedProject.name}</div>
              </div>
              <button className="modal-close" onClick={() => setSelectedProject(null)}><X size={14} /></button>
            </div>
            <div style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 20 }}>{selectedProject.description}</div>
            <div className="grid-2" style={{ gap: 12, marginBottom: 20 }}>
              {[['Manager', selectedProject.manager], ['Status', selectedProject.status], ['Priority', selectedProject.priority], ['Progress', `${selectedProject.progress}%`], ['Start Date', selectedProject.startDate], ['End Date', selectedProject.endDate]].map(([l, v]) => (
                <div key={l} style={{ padding: '10px 14px', background: 'rgba(255,255,255,0.03)', borderRadius: 8, border: '1px solid var(--border-color)' }}>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 3 }}>{l}</div>
                  <div style={{ fontSize: 13.5, color: 'var(--text-primary)', fontWeight: 600 }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 10 }}>Team Members</div>
              <div style={{ display: 'flex', gap: 8 }}>
                {selectedProject.team.map((m: string) => (
                  <div key={m} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', borderRadius: 20 }}>
                    <div className="avatar" style={{ width: 22, height: 22, fontSize: 9, borderRadius: 4 }}>{m.split(' ').map(n => n[0]).join('')}</div>
                    <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{m}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 10 }}>Milestones</div>
              {selectedProject.milestones.map((m: string, i: number) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ width: 20, height: 20, borderRadius: '50%', background: m.includes('✓') ? 'rgba(16,185,129,0.2)' : 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {m.includes('✓') ? <CheckCircle size={12} color="#10B981" /> : <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--text-muted)' }} />}
                  </div>
                  <span style={{ fontSize: 13, color: m.includes('✓') ? '#10B981' : 'var(--text-secondary)' }}>{m.replace(' ✓', '')}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {showCreate && (
        <div className="modal-overlay" onClick={() => setShowCreate(false)}>
          <div className="modal modal-lg" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Create New Project</div>
              <button className="modal-close" onClick={() => setShowCreate(false)}><X size={14} /></button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="form-group"><label className="form-label">Project Name</label><input className="form-input" placeholder="Project title" /></div>
              <div className="form-group"><label className="form-label">Description</label><textarea className="form-textarea" placeholder="Project scope and objectives..." /></div>
              <div className="grid-2">
                <div className="form-group"><label className="form-label">Priority</label><select className="form-select"><option>Low</option><option>Medium</option><option>High</option><option>Critical</option></select></div>
                <div className="form-group"><label className="form-label">Project Manager</label><input className="form-input" placeholder="Manager name" /></div>
              </div>
              <div className="grid-2">
                <div className="form-group"><label className="form-label">Start Date</label><input className="form-input" type="date" /></div>
                <div className="form-group"><label className="form-label">End Date</label><input className="form-input" type="date" /></div>
              </div>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                <button className="btn btn-secondary" onClick={() => setShowCreate(false)}>Cancel</button>
                <button className="btn btn-primary">Create Project</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
