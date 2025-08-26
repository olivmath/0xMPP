import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useProposalStore from '../store/proposalStore';
import './SignProposal.css';

const SignProposal = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProposalById, signProposal, getProposalProgress } = useProposalStore();
  const [proposal, setProposal] = useState(null);
  const [signerAddress, setSignerAddress] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const foundProposal = getProposalById(id);
    if (!foundProposal) {
      setError('Proposta não encontrada');
      return;
    }
    setProposal(foundProposal);
    
    // Simular endereço da wallet conectada
    // Em uma implementação real, isso viria da conexão com a wallet
    const mockAddress = `0x${Math.random().toString(16).substr(2, 40).toUpperCase()}`;
    setSignerAddress(mockAddress);
  }, [id, getProposalById]);

  const handleSign = async () => {
    if (!proposal || !signerAddress) return;
    
    setIsLoading(true);
    setError('');
    
    try {
      // Verificar se já assinou
      if (proposal.signatures.includes(signerAddress)) {
        setError('Você já assinou esta proposta');
        setIsLoading(false);
        return;
      }
      
      // Verificar se a proposta já está completa
      if (proposal.signatures.length >= proposal.requiredSignatures) {
        setError('Esta proposta já atingiu o número necessário de assinaturas');
        setIsLoading(false);
        return;
      }
      
      // Simular delay de assinatura (como se fosse uma transação blockchain)
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Assinar a proposta
      signProposal(id, signerAddress);
      
      // Redirecionar para o dashboard após sucesso
      setTimeout(() => {
        navigate('/proposals');
      }, 1000);
      
    } catch (err) {
      setError('Erro ao assinar proposta. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/proposals');
  };

  if (error && !proposal) {
    return (
      <div className="sign-proposal">
        <div className="sign-proposal-container">
          <div className="error-state">
            <h2>❌ {error}</h2>
            <button className="cancel-button" onClick={handleCancel}>
              Voltar ao Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!proposal) {
    return (
      <div className="sign-proposal">
        <div className="loading">Carregando proposta...</div>
      </div>
    );
  }

  const progress = getProposalProgress(proposal);
  const isComplete = proposal.signatures.length >= proposal.requiredSignatures;
  const alreadySigned = proposal.signatures.includes(signerAddress);

  return (
    <div className="sign-proposal">
      <div className="sign-proposal-container">
        <div className="proposal-info">
          <h1 className="proposal-name">{proposal.name}</h1>
          
          <div className="progress-section">
            <div className="progress-bar">
              {Array.from({ length: proposal.requiredSignatures }, (_, i) => (
                <div
                  key={i}
                  className={`progress-segment ${
                    i < proposal.signatures.length ? 'completed' : 'pending'
                  }`}
                />
              ))}
            </div>
            <div className="progress-text">
              {proposal.signatures.length} / {proposal.requiredSignatures} assinaturas
            </div>
          </div>
        </div>
        
        <div className="signers-preview">
          <h3>Signatários Atuais</h3>
          {proposal.signatures.length === 0 ? (
            <div className="no-signers">
              <p>Seja o primeiro a assinar!</p>
            </div>
          ) : (
            <div className="signers-list">
              {proposal.signatures.map((signature, index) => (
                <div key={index} className="signer-item">
                  <span className="signer-label">Signer {index + 1}:</span>
                  <span className="signer-address">
                    {signature.length > 20 
                      ? `${signature.slice(0, 8)}...${signature.slice(-6)}`
                      : signature
                    }
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
        
        <div className="wallet-info">
          <h3>Sua Wallet</h3>
          <div className="wallet-address">
            {signerAddress.slice(0, 8)}...{signerAddress.slice(-6)}
          </div>
        </div>
        
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}
        
        <div className="action-buttons">
          <button 
            className="cancel-button"
            onClick={handleCancel}
            disabled={isLoading}
          >
            Cancelar
          </button>
          
          <button 
            className={`sign-button ${
              isComplete || alreadySigned ? 'disabled' : ''
            }`}
            onClick={handleSign}
            disabled={isLoading || isComplete || alreadySigned}
          >
            {isLoading ? (
              <span className="loading-spinner">⏳ Assinando...</span>
            ) : alreadySigned ? (
              '✓ Já Assinado'
            ) : isComplete ? (
              'Proposta Completa'
            ) : (
              'Assinar Proposta'
            )}
          </button>
        </div>
        
        {isComplete && (
          <div className="completion-notice">
            🎉 Esta proposta já atingiu o número necessário de assinaturas!
          </div>
        )}
      </div>
    </div>
  );
};

export default SignProposal;