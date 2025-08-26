import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, QrCode, FileText, Users, Clock, CheckCircle, ArrowLeft } from 'lucide-react';
import useProposalStore from '../store/proposalStore';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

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

  const handleProposalClick = (proposal: any) => {
    setCurrentProposal(proposal);
    navigate(`/proposal/${proposal.id}`);
  };

  const getProposalStatus = (proposal: any) => {
    const progress = (proposal.signatures.length / proposal.requiredSignatures) * 100;
    if (progress === 100) return { status: 'completed', label: 'Concluída', variant: 'success' };
    if (progress >= 50) return { status: 'in-progress', label: 'Em Andamento', variant: 'warning' };
    return { status: 'pending', label: 'Pendente', variant: 'pending' };
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <motion.div 
        className="container mx-auto px-6 py-12 max-w-5xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center mb-8">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate('/')}
              className="mr-4 hover:bg-gray-100 rounded-full"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-light text-slate-900 mb-2">
                Propostas
              </h1>
              <p className="text-slate-600 text-sm">
                Gerencie e acompanhe todas as propostas do protocolo
              </p>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button 
              onClick={handleCreateProposal}
              className="bg-slate-900 hover:bg-slate-800 text-white shadow-sm hover:shadow-md transition-all duration-200"
              size="lg"
            >
              <Plus className="w-4 h-4 mr-2" />
              Nova Proposta
            </Button>
            
            <Button 
              onClick={handleScanProposal}
              variant="outline"
              size="lg"
              className="border-slate-300 hover:bg-slate-50 text-slate-700"
            >
              <QrCode className="w-4 h-4 mr-2" />
              Escanear QR
            </Button>
          </div>
        </div>

        {/* Content */}
        {proposals.length === 0 ? (
          <div className="text-center py-20">
            <Card className="border-0 shadow-sm bg-white">
              <CardContent className="pt-12 pb-12">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-slate-100 flex items-center justify-center">
                  <FileText className="w-8 h-8 text-slate-600" />
                </div>
                <h3 className="text-xl font-medium text-slate-900 mb-2">
                  Nenhuma proposta encontrada
                </h3>
                <p className="text-slate-600 mb-8 text-sm">
                  Comece criando sua primeira proposta de governança
                </p>
                <Button 
                  onClick={handleCreateProposal}
                  className="bg-slate-900 hover:bg-slate-800 text-white"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Criar Primeira Proposta
                </Button>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {proposals.map((proposal: any) => {
              const { status, label } = getProposalStatus(proposal);
              const progress = (proposal.signatures.length / proposal.requiredSignatures) * 100;
              
              return (
                <motion.div
                  key={proposal.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                  className="cursor-pointer"
                  onClick={() => handleProposalClick(proposal)}
                >
                  <Card className="h-full bg-white border-0 shadow-sm hover:shadow-md transition-all duration-200">
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-lg font-medium text-slate-900 line-clamp-2">
                          {proposal.name}
                        </CardTitle>
                        <Badge 
                          variant={status === 'completed' ? 'default' : 'secondary'} 
                          className="ml-2 shrink-0 text-xs"
                        >
                          {label}
                        </Badge>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="pt-0">
                      {/* Progress Section */}
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-slate-600">
                            Assinaturas
                          </span>
                          <span className="text-sm font-medium text-slate-900">
                            {proposal.signatures.length}/{proposal.requiredSignatures}
                          </span>
                        </div>
                        <Progress value={progress} className="h-1.5" />
                      </div>
                      
                      {/* Stats */}
                      <div className="flex items-center justify-between text-sm text-slate-500">
                        <div className="flex items-center space-x-1">
                          <Users className="w-4 h-4" />
                          <span>{proposal.signatures.length} assinantes</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          {status === 'completed' ? (
                            <CheckCircle className="w-4 h-4 text-green-600" />
                          ) : (
                            <Clock className="w-4 h-4 text-amber-600" />
                          )}
                          <span>{status === 'completed' ? 'Finalizada' : 'Ativa'}</span>
                        </div>
                      </div>
                      
                      {/* Action Hint */}
                      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                        <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                          Clique para ver detalhes
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default ProposalsList;