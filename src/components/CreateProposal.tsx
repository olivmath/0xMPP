import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, FileText, Users, AlertCircle } from 'lucide-react';
import useProposalStore from '../store/proposalStore';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';

const CreateProposal = () => {
  const navigate = useNavigate();
  const { createProposal } = useProposalStore();
  const [formData, setFormData] = useState({
    name: '',
    requiredSignatures: ''
  });
  const [errors, setErrors] = useState<any>({});

  const handleInputChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev: any) => ({
      ...prev,
      [name]: value
    }));
    
    // Limpar erro quando usuário começar a digitar
    if (errors[name]) {
      setErrors((prev: any) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors: any = {};
    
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

  const handleSubmit = (e: any) => {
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
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-6 py-12 max-w-2xl">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={handleCancel}
            className="mb-6 text-slate-600 hover:text-slate-900 hover:bg-gray-100 rounded-full"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar
          </Button>
          
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-slate-100 rounded-full mb-4">
              <FileText className="h-6 w-6 text-slate-600" />
            </div>
            <h1 className="text-2xl font-light text-slate-900 mb-2">
              Nova Proposta
            </h1>
            <p className="text-slate-600 text-sm">
              Crie uma nova proposta para votação da comunidade
            </p>
          </div>
        </div>

        {/* Form Card */}
        <Card className="shadow-sm border-0 bg-white">
          <CardHeader className="text-center pb-6">
            <CardTitle className="text-lg font-medium text-slate-900">
              Detalhes da Proposta
            </CardTitle>
            <CardDescription className="text-slate-600 text-sm">
              Preencha as informações necessárias para criar sua proposta
            </CardDescription>
          </CardHeader>
            
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Nome da Proposta */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-slate-700 dark:text-slate-300">
                    Nome da Proposta
                  </label>
                  <div className="relative">
                    <FileText className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`pl-10 w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent ${errors.name ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
                      placeholder="Digite o nome da proposta"
                    />
                  </div>
                  {errors.name && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center text-red-600 text-sm"
                    >
                      <AlertCircle className="mr-1 h-4 w-4" />
                      {errors.name}
                    </motion.div>
                  )}
                </div>
                
                {/* Número de Assinaturas */}
                <div className="space-y-2">
                  <label htmlFor="requiredSignatures" className="text-slate-700 dark:text-slate-300">
                    Número de Assinaturas Necessárias
                  </label>
                  <div className="relative">
                    <Users className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <input
                      type="number"
                      id="requiredSignatures"
                      name="requiredSignatures"
                      value={formData.requiredSignatures}
                      onChange={handleInputChange}
                      className={`pl-10 w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent ${errors.requiredSignatures ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
                      placeholder="Ex: 3"
                      min="1"
                      max="10"
                    />
                  </div>
                  {errors.requiredSignatures && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center text-red-600 text-sm"
                    >
                      <AlertCircle className="mr-1 h-4 w-4" />
                      {errors.requiredSignatures}
                    </motion.div>
                  )}
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Defina quantas assinaturas são necessárias para aprovar esta proposta (1-10)
                  </p>
                </div>
                
                {/* Botões */}
                <div className="flex flex-col sm:flex-row gap-3 pt-6">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleCancel}
                    className="flex-1 border-slate-300 text-slate-700 hover:bg-slate-50"
                  >
                    Cancelar
                  </Button>
                  
                  <Button
                    type="submit"
                    className="flex-1 bg-slate-900 hover:bg-slate-800 text-white shadow-sm hover:shadow-md transition-all duration-200"
                  >
                    <FileText className="mr-2 h-4 w-4" />
                    Criar Proposta
                  </Button>
                </div>
              </form>
            </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CreateProposal;