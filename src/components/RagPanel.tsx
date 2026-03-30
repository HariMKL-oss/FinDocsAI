import React, { useState } from 'react';
import './RagPanel.css';
import { useChatStore } from '../store/chatStore';

export const RagPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'telemetry' | 'context'>('telemetry');
  const { telemetry, activeChunks } = useChatStore();

  return (
    <aside className="rag-panel glass-panel">
      <div className="panel-tabs">
        <button 
          className={activeTab === 'telemetry' ? 'active' : ''} 
          onClick={() => setActiveTab('telemetry')}
        >
          Telemetry
        </button>
        <button 
          className={activeTab === 'context' ? 'active' : ''} 
          onClick={() => setActiveTab('context')}
        >
          Context
        </button>
      </div>

      {activeTab === 'telemetry' ? (
        <div className="panel-content">
          <div className="metric">
            <span className="label">Routing</span>
            <span className={`value ${telemetry.routing.includes('Tier 3') ? 'tier-3' : 'tier-1'}`}>
              {telemetry.routing}
            </span>
          </div>
          <div className="metric">
            <span className="label">Latency</span>
            <span className="value">{telemetry.latency}</span>
          </div>
          <div className="metric">
            <span className="label">Cost/Query</span>
            <span className="value">{telemetry.cost}</span>
          </div>
          <div className="metric">
            <span className="label">Tokens</span>
            <span className="value">{telemetry.tokens}</span>
          </div>
        </div>
      ) : (
        <div className="panel-content chunks-list">
          {activeChunks.length === 0 && <div className="no-chunks">No chunks retrieved yet.</div>}
          {activeChunks.map(chunk => (
            <div key={chunk.id} className="chunk-card">
              <div className="chunk-header">
                <span className="chunk-id">{chunk.id}</span>
                <span className="chunk-score">{(chunk.score * 100).toFixed(1)}% Match</span>
              </div>
              <div className="chunk-source">{chunk.source}</div>
            </div>
          ))}
        </div>
      )}
    </aside>
  );
};
