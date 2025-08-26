import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, FileText, Users, CheckCircle, Clock, Wallet, AlertCircle } from 'lucide-react';
import useProposalStore from '../store/proposalStore';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

const SignProposal = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProposalById, signProposal, getProposalProgress } = useProposalStore();
  const [proposal, setProposal] = useState<any>(null);
  const [signerAddress, setSignerAddress] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const foundProposal = getProposalById(id!);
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
      signProposal(id!, signerAddress);
      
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
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-xl mb-4">❌ {error}</div>
          <Button onClick={handleCancel} variant="outline">
            Voltar ao Dashboard
          </Button>
        </div>
      </div>
    );
  }

  if (!proposal) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-900 mx-auto mb-4"></div>
          <p className="text-slate-600">Carregando proposta...</p>
        </div>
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
            <Card className="shadow-sm border border-slate-200 bg-white">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg text-slate-900 mb-2 flex items-center gap-2">
                      <FileText className="w-5 h-5 text-slate-600" />
                      {proposal.name}
                    </CardTitle>
                    <div className="flex items-center gap-2 mb-4">
                      <Badge variant={statusInfo.variant as any}>
                        {statusInfo.status === 'completed' && <CheckCircle className="mr-1 h-3 w-3" />}
                        {statusInfo.status === 'in-progress' && <Clock className="mr-1 h-3 w-3" />}
                        {statusInfo.status === 'pending' && <Clock className="mr-1 h-3 w-3" />}
                        {statusInfo.label}
                      </Badge>
                      <span className="text-sm text-slate-600">
                        {proposal.signatures.length} de {proposal.requiredSignatures} assinaturas
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Progress value={progressPercent} className="h-2" />
                  <p className="text-sm text-slate-600">
                    {progressPercent.toFixed(0)}% concluído
                  </p>
                </div>
              </CardHeader>
            </Card>
          </motion.div>

          {/* Signers Preview Card */}
          <Card className="mb-6 shadow-sm border border-slate-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-slate-600" />
                Assinaturas Coletadas
              </CardTitle>
            </CardHeader>
            <CardContent>
              {proposal.signatures && proposal.signatures.length > 0 ? (
                <div className="space-y-3">
                  {proposal.signatures.map((signature: string, index: number) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                      <div className="flex items-center justify-center w-8 h-8 bg-slate-900 text-white rounded-full text-sm font-medium">
                        {index + 1}
                      </div>
                      <div className="font-mono text-sm text-slate-700 break-all">{signature}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-500 text-center py-4">Nenhuma assinatura coletada ainda</p>
              )}
            </CardContent>
          </Card>

          {/* Wallet Info Card */}
          <Card className="mb-6 shadow-sm border border-slate-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wallet className="w-5 h-5 text-slate-600" />
                Informações da Carteira
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <label htmlFor="signerAddress" className="text-sm font-medium text-slate-700">
                  Endereço da Carteira:
                </label>
                <input
                  type="text"
                  id="signerAddress"
                  value={signerAddress}
                  onChange={(e: any) => setSignerAddress(e.target.value)}
                  placeholder="0x..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                />
              </div>
            </CardContent>
          </Card>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-500" />
              <p className="text-red-700">{error}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4 justify-end">
            <Button 
              variant="outline"
              onClick={handleCancel}
            >
              Cancelar
            </Button>
            <Button 
              onClick={handleSign}
              disabled={isLoading || !signerAddress.trim()}
              className="bg-slate-900 hover:bg-slate-800"
            >
              {isLoading ? 'Assinando...' : 'Assinar Proposta'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

const getProposalStatus = (proposal: any) => {
  if (!proposal) return 'Desconhecido';
  
  const signatureCount = proposal.signatures?.length || 0;
  const requiredSignatures = proposal.requiredSignatures || 1;
  
  if (signatureCount >= requiredSignatures) {
    return 'Completa';
  } else if (signatureCount > 0) {
    return 'Em Progresso';
  } else {
    return 'Pendente';
  }
};

export default SignProposal;