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

  const getProposalStatus = () => {
    const progressPercent = (proposal.signatures.length / proposal.requiredSignatures) * 100;
    if (progressPercent === 100) return { status: 'completed', label: 'Concluída', variant: 'success' };
    if (progressPercent >= 50) return { status: 'in-progress', label: 'Em Andamento', variant: 'warning' };
    return { status: 'pending', label: 'Pendente', variant: 'pending' };
  };

  const statusInfo = getProposalStatus();
  const progressPercent = (proposal.signatures.length / proposal.requiredSignatures) * 100;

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
              Assinar Proposta
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Revise os detalhes e assine a proposta
            </p>
          </div>
        </motion.div>

        <div className="max-w-2xl mx-auto space-y-6">
          {/* Proposal Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="shadow-xl border-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-xl text-slate-900 dark:text-slate-100 mb-2">
                      {proposal.name}
                    </CardTitle>
                    <div className="flex items-center gap-2 mb-4">
                      <Badge variant={statusInfo.variant}>
                        {statusInfo.status === 'completed' && <CheckCircle className="mr-1 h-3 w-3" />}
                        {statusInfo.status === 'in-progress' && <Clock className="mr-1 h-3 w-3" />}
                        {statusInfo.status === 'pending' && <Clock className="mr-1 h-3 w-3" />}
                        {statusInfo.label}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-600 dark:text-slate-400">Progresso das Assinaturas</span>
                    <span className="font-medium text-slate-900 dark:text-slate-100">
                      {proposal.signatures.length} / {proposal.requiredSignatures}
                    </span>
                  </div>
                  <Progress value={progressPercent} className="h-3" />
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {progressPercent.toFixed(0)}% concluído
                  </p>
                </div>
              </CardHeader>
            </Card>
          </motion.div>

          {/* Signers Preview Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="shadow-xl border-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center text-slate-900 dark:text-slate-100">
                  <Users className="mr-2 h-5 w-5" />
                  Signatários Atuais ({proposal.signatures.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                {proposal.signatures.length === 0 ? (
                  <div className="text-center py-6">
                    <Users className="mx-auto h-12 w-12 text-slate-400 mb-4" />
                    <p className="text-slate-600 dark:text-slate-400">Seja o primeiro a assinar!</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {proposal.signatures.map((signature, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                        <div className="flex items-center justify-center w-8 h-8 bg-green-500 text-white rounded-full text-sm font-medium">
                          #{index + 1}
                        </div>
                        <div className="flex-1">
                          <p className="font-mono text-sm text-slate-700 dark:text-slate-300">
                            {signature.length > 20 
                              ? `${signature.slice(0, 8)}...${signature.slice(-6)}`
                              : signature
                            }
                          </p>
                        </div>
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Wallet Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="shadow-xl border-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center text-slate-900 dark:text-slate-100">
                  <Wallet className="mr-2 h-5 w-5" />
                  Sua Wallet
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                  <Wallet className="h-5 w-5 text-blue-500" />
                  <p className="font-mono text-sm text-slate-700 dark:text-slate-300">
                    {signerAddress.slice(0, 8)}...{signerAddress.slice(-6)}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4"
            >
              <div className="flex items-center">
                <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
                <p className="text-red-700 dark:text-red-400">{error}</p>
              </div>
            </motion.div>
          )}

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-3 pt-6"
          >
            <Button
              variant="outline"
              onClick={handleCancel}
              className="flex-1 border-slate-300 text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              Cancelar
            </Button>
            
            {isComplete ? (
              <div className="flex-1 flex items-center justify-center p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                <CheckCircle className="mr-2 h-5 w-5 text-green-500" />
                <span className="text-green-700 dark:text-green-400 font-medium">
                  Proposta já está completa!
                </span>
              </div>
            ) : alreadySigned ? (
              <div className="flex-1 flex items-center justify-center p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                <CheckCircle className="mr-2 h-5 w-5 text-blue-500" />
                <span className="text-blue-700 dark:text-blue-400 font-medium">
                  Você já assinou esta proposta
                </span>
              </div>
            ) : (
              <Button
                onClick={handleSign}
                disabled={isLoading}
                className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Assinando...
                  </>
                ) : (
                  <>
                    <FileText className="mr-2 h-4 w-4" />
                    Assinar Proposta
                  </>
                )}
              </Button>
            )}
          </motion.div>
        </div>
        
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

export default SignProposal;