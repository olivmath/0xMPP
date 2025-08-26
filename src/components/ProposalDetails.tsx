import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Share2, Users, CheckCircle, Clock, Copy, QrCode } from 'lucide-react';
import QRCode from 'qrcode';
import useProposalStore from '../store/proposalStore';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { LoadingSpinner } from './ui/spinner';
import { copyToClipboard } from '../lib/utils';

// Interfaces
interface Proposal {
  id: string;
  name: string;
  requiredSignatures: number;
  signatures: string[];
  createdAt: string;
  qrCode: string;
}

interface StatusInfo {
  status: 'completed' | 'in-progress' | 'pending';
  label: string;
  variant: 'success' | 'warning' | 'pending';
}

const ProposalDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getProposalById } = useProposalStore();
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');
  const [proposal, setProposal] = useState<Proposal | null>(null);

  useEffect(() => {
    if (!id) {
      navigate('/proposals');
      return;
    }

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
    .then((url: string) => {
      setQrCodeUrl(url);
    })
    .catch(() => {
      console.error('Erro ao gerar QR Code');
    });
  }, [id, getProposalById, navigate]);

  if (!proposal) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <LoadingSpinner className="" text="Carregando proposta..." />
      </div>
    );
  }


  const handleBack = () => {
    navigate('/proposals');
  };

  const handleShare = async (): Promise<void> => {
    if (!proposal || !id) return;
    
    const shareUrl = `${window.location.origin}/sign/${id}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Assinar Proposta: ${proposal.name}`,
          text: 'Clique para assinar esta proposta',
          url: shareUrl
        });
      } catch {
        console.log('Compartilhamento cancelado');
      }
    } else {
      await copyToClipboard(shareUrl);
      // Aqui você poderia mostrar um toast de sucesso
      alert('Link copiado para a área de transferência!');
    }
  };

  const getProposalStatus = (): StatusInfo => {
    if (!proposal) return { status: 'pending', label: 'Pendente', variant: 'pending' };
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
            onClick={handleBack}
            className="mb-4 text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar para Propostas
          </Button>
        </motion.div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Proposal Header Card */}
            <Card className="shadow-xl border-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-2xl text-slate-900 dark:text-slate-100 mb-2">
                      {proposal.name}
                    </CardTitle>
                    <div className="flex items-center gap-2 mb-4">
                      <Badge variant={statusInfo.variant as 'success' | 'warning' | 'pending'}>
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

            {/* Signers Card */}
            <Card className="shadow-xl border-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center text-slate-900 dark:text-slate-100">
                  <Users className="mr-2 h-5 w-5" />
                  Signatários ({proposal.signatures.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                {proposal.signatures.length === 0 ? (
                  <div className="text-center py-8">
                    <Users className="mx-auto h-12 w-12 text-slate-400 mb-4" />
                    <p className="text-slate-600 dark:text-slate-400 mb-2">Nenhuma assinatura ainda</p>
                    <p className="text-sm text-slate-500 dark:text-slate-500">
                      Compartilhe o QR code para coletar assinaturas
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {proposal.signatures.map((signature, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg"
                      >
                        <div className="flex items-center justify-center w-8 h-8 bg-green-500 text-white rounded-full text-sm font-medium">
                          #{index + 1}
                        </div>
                        <div className="flex-1">
                          <p className="font-mono text-sm text-slate-700 dark:text-slate-300">
                            {signature.length > 20 
                              ? `${signature.slice(0, 10)}...${signature.slice(-8)}`
                              : signature
                            }
                          </p>
                        </div>
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      </motion.div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Completion Banner */}
            {progressPercent >= 100 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-6 rounded-xl shadow-lg"
              >
                <div className="flex items-center justify-center text-center">
                  <CheckCircle className="mr-3 h-8 w-8" />
                  <div>
                    <h3 className="text-xl font-bold mb-1">🎉 Proposta Concluída!</h3>
                    <p className="text-green-100">Todas as assinaturas foram coletadas com sucesso.</p>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            {/* QR Code Card */}
            <Card className="shadow-xl border-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm">
              <CardHeader className="text-center">
                <CardTitle className="flex items-center justify-center text-slate-900 dark:text-slate-100">
                  <QrCode className="mr-2 h-5 w-5" />
                  Compartilhar
                </CardTitle>
                <CardDescription className="text-slate-600 dark:text-slate-400">
                  Escaneie para assinar a proposta
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                {qrCodeUrl && (
                  <div className="flex justify-center p-4 bg-white rounded-lg border-2 border-dashed border-slate-200 dark:border-slate-600">
                    <img 
                      src={qrCodeUrl} 
                      alt="QR Code para assinar proposta" 
                      className="w-40 h-40 rounded-lg"
                    />
                  </div>
                )}
                <Button
                  onClick={handleShare}
                  className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white"
                >
                  <Share2 className="mr-2 h-4 w-4" />
                  Compartilhar Link
                </Button>
              </CardContent>
            </Card>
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

export default ProposalDetails;