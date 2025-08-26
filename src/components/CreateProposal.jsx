import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useProposalStore from '../store/proposalStore';
import './CreateProposal.css';

const CreateProposal = () => {
  const navigate = useNavigate();
  const { createProposal } = useProposalStore();
  const [formData, setFormData] = useState({
    name: '',
    requiredSignatures: ''
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Limpar erro quando usuário começar a digitar
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Nome da proposta é obrigatório';
    }
    
    if (!formData.requiredSignatures) {
      newErrors.requiredSignatures = 'Número de assinaturas é obrigatório';
    } else if (parseInt(formData.requiredSignatures) < 1) {
      newErrors.requiredSignatures = 'Deve ser pelo menos 1 assinatura';
    } else if (parseInt(formData.requiredSignatures) > 10) {
      newErrors.requiredSignatures = 'Máximo de 10 assinaturas';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const newProposal = createProposal(formData.name, formData.requiredSignatures);
      navigate(`/proposal/${newProposal.id}`);
    }
  };

  const handleCancel = () => {
    navigate('/proposals');
  };

  return (
    <div className="create-proposal">
      <div className="create-proposal-container">
        <h1 className="create-proposal-title">Nova Proposta</h1>
        
        <form onSubmit={handleSubmit} className="proposal-form">
          <div className="form-group">
            <label htmlFor="name" className="form-label">
              Nome da Proposta
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className={`form-input ${errors.name ? 'error' : ''}`}
              placeholder="Digite o nome da proposta"
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>
          
          <div className="form-group">
            <label htmlFor="requiredSignatures" className="form-label">
              Número de Assinaturas Necessárias
            </label>
            <input
              type="number"
              id="requiredSignatures"
              name="requiredSignatures"
              value={formData.requiredSignatures}
              onChange={handleInputChange}
              className={`form-input ${errors.requiredSignatures ? 'error' : ''}`}
              placeholder="Ex: 3"
              min="1"
              max="10"
            />
            {errors.requiredSignatures && (
              <span className="error-message">{errors.requiredSignatures}</span>
            )}
          </div>
          
          <div className="form-buttons">
            <button
              type="button"
              onClick={handleCancel}
              className="cancel-button"
            >
              Cancelar
            </button>
            
            <button
              type="submit"
              className="create-button"
            >
              Criar Proposta
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateProposal;