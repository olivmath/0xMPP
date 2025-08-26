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

  const handleProposalClick = (proposal) => {
    setCurrentProposal(proposal);
    navigate(`/proposal/${proposal.id}`);
  };

  const getProposalStatus = (proposal) => {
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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <motion.div 
        className="container mx-auto px-4 py-8 max-w-6xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate('/')}
                className="hover:bg-gray-200 dark:hover:bg-gray-700"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  Propostas de Governança
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  Gerencie e acompanhe todas as propostas do protocolo
                </p>
              </div>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              onClick={handleCreateProposal}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
              size="lg"
            >
              <Plus className="w-5 h-5 mr-2" />
              Criar Nova Proposta
            </Button>
            
            <Button 
              onClick={handleScanProposal}
              variant="outline"
              size="lg"
              className="border-2 hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              <QrCode className="w-5 h-5 mr-2" />
              Escanear Proposta
            </Button>
          </div>
        </motion.div>

        {/* Content */}
        {proposals.length === 0 ? (
          <motion.div variants={itemVariants}>
            <Card className="text-center py-16 bg-white/50 backdrop-blur-sm border-dashed border-2 border-gray-300 dark:border-gray-600">
              <CardContent>
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 flex items-center justify-center">
                  <FileText className="w-12 h-12 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Nenhuma proposta encontrada
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Comece criando sua primeira proposta de governança
                </p>
                <Button 
                  onClick={handleCreateProposal}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Criar Primeira Proposta
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {proposals.map((proposal, index) => {
              const { status, label, variant } = getProposalStatus(proposal);
              const progress = (proposal.signatures.length / proposal.requiredSignatures) * 100;
              
              return (
                <motion.div
                  key={proposal.id}
                  variants={itemVariants}
                  whileHover={{ y: -5, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="cursor-pointer"
                  onClick={() => handleProposalClick(proposal)}
                >
                  <Card className="h-full bg-white/80 backdrop-blur-sm hover:bg-white/90 dark:bg-gray-800/80 dark:hover:bg-gray-800/90 border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-2">
                          {proposal.name}
                        </CardTitle>
                        <Badge variant={variant} className="ml-2 shrink-0">
                          {label}
                        </Badge>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="pt-0">
                      {/* Progress Section */}
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            Progresso das Assinaturas
                          </span>
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            {proposal.signatures.length}/{proposal.requiredSignatures}
                          </span>
                        </div>
                        <Progress value={progress} className="h-2" />
                      </div>
                      
                      {/* Stats */}
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center space-x-2">
                          <Users className="w-4 h-4 text-blue-500" />
                          <span className="text-gray-600 dark:text-gray-400">
                            {proposal.signatures.length} assinantes
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          {status === 'completed' ? (
                            <CheckCircle className="w-4 h-4 text-green-500" />
                          ) : (
                            <Clock className="w-4 h-4 text-orange-500" />
                          )}
                          <span className="text-gray-600 dark:text-gray-400">
                            {status === 'completed' ? 'Finalizada' : 'Ativa'}
                          </span>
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
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default ProposalsList;