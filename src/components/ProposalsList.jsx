import React from 'react';
import { useNavigate } from 'react-router-dom';
import useProposalStore from '../store/proposalStore';
import './ProposalsList.css';

const ProposalsList = () => {
  const navigate = useNavigate();
  const { proposals, getProposalProgress, setCurrentProposal } = useProposalStore();

  const handleCreateProposal = () => {
    navigate('/create-proposal');
  };

  const handleScanProposal = () => {
    // Simular escaneamento - na implementação real seria um scanner de QR
    const proposalId = prompt('Digite o ID da proposta para assinar:');
    if (proposalId) {
      navigate(`/sign/${proposalId}`);
    }
  };

  const handleProposalClick = (proposal) => {
    setCurrentProposal(proposal);
    navigate(`/proposal/${proposal.id}`);
  };

  const renderProgressBar = (proposal) => {
    const completedSegments = proposal.signatures.length;
    const totalSegments = proposal.requiredSignatures;
    const segments = [];

    for (let i = 0; i < totalSegments; i++) {
      segments.push(
        <div
          key={i}
          className={`progress-segment ${
            i < completedSegments ? 'completed' : 'pending'
          }`}
        />
      );
    }

    return <div className="progress-bar">{segments}</div>;
  };

  return (
    <div className="proposals-list">
      <div className="proposals-container">
        <h1 className="proposals-title">Propostas</h1>
        
        {proposals.length === 0 ? (
          <div className="no-proposals">
            <p>Nenhuma proposta encontrada</p>
            <p>Crie sua primeira proposta!</p>
          </div>
        ) : (
          <div className="proposals-grid">
            {proposals.map((proposal) => (
              <div
                key={proposal.id}
                className="proposal-card"
                onClick={() => handleProposalClick(proposal)}
              >
                <div className="proposal-name">{proposal.name}</div>
                {renderProgressBar(proposal)}
                <div className="proposal-stats">
                  {proposal.signatures.length} / {proposal.requiredSignatures} assinaturas
                </div>
              </div>
            ))}
          </div>
        )}
        
        <div className="action-buttons">
          <button 
            className="action-button create-button"
            onClick={handleCreateProposal}
          >
            Criar Nova Proposta
          </button>
          
          <button 
            className="action-button scan-button"
            onClick={handleScanProposal}
          >
            Escanear Proposta
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProposalsList;