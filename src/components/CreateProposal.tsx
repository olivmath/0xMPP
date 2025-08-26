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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Button
            variant="ghost"
            onClick={handleCancel}
            className="mb-4 text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar para Propostas
          </Button>
          
          <div className="text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mb-4"
            >
              <FileText className="h-8 w-8 text-white" />
            </motion.div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-2">
              Nova Proposta
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Crie uma nova proposta para votação da comunidade
            </p>
          </div>
        </motion.div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="max-w-2xl mx-auto"
        >
          <Card className="shadow-xl border-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm">
            <CardHeader className="text-center pb-6">
              <CardTitle className="text-xl text-slate-900 dark:text-slate-100">
                Detalhes da Proposta
              </CardTitle>
              <CardDescription className="text-slate-600 dark:text-slate-400">
                Preencha as informações necessárias para criar sua proposta
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Nome da Proposta */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-slate-700 dark:text-slate-300">
                    Nome da Proposta
                  </Label>
                  <div className="relative">
                    <FileText className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <Input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`pl-10 ${errors.name ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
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
                  <Label htmlFor="requiredSignatures" className="text-slate-700 dark:text-slate-300">
                    Número de Assinaturas Necessárias
                  </Label>
                  <div className="relative">
                    <Users className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <Input
                      type="number"
                      id="requiredSignatures"
                      name="requiredSignatures"
                      value={formData.requiredSignatures}
                      onChange={handleInputChange}
                      className={`pl-10 ${errors.requiredSignatures ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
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
                    className="flex-1 border-slate-300 text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
                  >
                    Cancelar
                  </Button>
                  
                  <Button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transition-all duration-200"
                  >
                    <FileText className="mr-2 h-4 w-4" />
                    Criar Proposta
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </motion.div>
        
        {/* Decorative Elements */}
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              rotate: [0, 360],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-blue-400/20 to-indigo-400/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              rotate: [360, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-indigo-400/20 to-purple-400/20 rounded-full blur-3xl"
          />
        </div>
      </div>
    </div>
  );
};

export default CreateProposal;