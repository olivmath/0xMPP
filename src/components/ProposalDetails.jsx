import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import QRCode from 'qrcode';
import useProposalStore from '../store/proposalStore';
import './ProposalDetails.css';

const ProposalDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProposalById, getProposalProgress } = useProposalStore();
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [proposal, setProposal] = useState(null);

  useEffect(() => {
    const foundProposal = getProposalById(id);
    if (!foundProposal) {
      navigate('/proposals');
      return;
    }
    
    setProposal(foundProposal);
    
    // Gerar QR Code
    const signUrl = `${window.location.origin}/sign/${id}`;
    QRCode.toDataURL(signUrl, {
      width: 200,
      margin: 2,
      color: {
        dark: '#2c3e50',
        light: '#ffffff'
      }
    })
    .then(url => {
      setQrCodeUrl(url);
    })
    .catch(err => {
      console.error('Erro ao gerar QR Code:', err);
    });
  }, [id, getProposalById, navigate]);

  if (!proposal) {
    return (
      <div className="proposal-details">
        <div className="loading">Carregando...</div>
      </div>
    );
  }

  const progress = getProposalProgress(proposal);
  const completedSegments = proposal.signatures.length;
  const totalSegments = proposal.requiredSignatures;

  const renderProgressBar = () => {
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

  const handleBack = () => {
    navigate('/proposals');
  };

  const handleShare = () => {
    const shareUrl = `${window.location.origin}/sign/${id}`;
    if (navigator.share) {
      navigator.share({
        title: `Proposta: ${proposal.name}`,
        text: 'Assine esta proposta multi-sig',
        url: shareUrl
      });
    } else {
      navigator.clipboard.writeText(shareUrl).then(() => {
        alert('Link copiado para a área de transferência!');
      });
    }
  };

  return (
    <div className="proposal-details">
      <div className="proposal-details-container">
        <button className="back-button" onClick={handleBack}>
          ← Voltar
        </button>
        
        <div className="proposal-header">
          <h1 className="proposal-title">{proposal.name}</h1>
          {renderProgressBar()}
          <div className="proposal-stats">
            {proposal.signatures.length} / {proposal.requiredSignatures} assinaturas
          </div>
        </div>
        
        <div className="qr-section">
          <h3>Compartilhe para Assinaturas</h3>
          <div className="qr-container">
            {qrCodeUrl && (
              <img 
                src={qrCodeUrl} 
                alt="QR Code para assinar proposta" 
                className="qr-code"
              />
            )}
          </div>
          <button className="share-button" onClick={handleShare}>
            Compartilhar Link
          </button>
        </div>
        
        <div className="signers-section">
          <h3>Signatários ({proposal.signatures.length})</h3>
          {proposal.signatures.length === 0 ? (
            <div className="no-signers">
              <p>Nenhuma assinatura ainda</p>
              <p>Compartilhe o QR code para coletar assinaturas</p>
            </div>
          ) : (
            <div className="signers-list">
              {proposal.signatures.map((signature, index) => (
                <div key={index} className="signer-item">
                  <div className="signer-number">#{index + 1}</div>
                  <div className="signer-address">
                    {signature.length > 20 
                      ? `${signature.slice(0, 10)}...${signature.slice(-8)}`
                      : signature
                    }
                  </div>
                  <div className="signer-status">✓</div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        {progress >= 100 && (
          <div className="completion-banner">
            🎉 Proposta Completa! Todas as assinaturas foram coletadas.
          </div>
        )}
      </div>
    </div>
  );
};

export default ProposalDetails;