import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Shield, Users, FileText } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { GridPattern } from './ui/grid-pattern';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  const handleEnterGovernance = () => {
    navigate('/proposals');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2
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

  interface Feature {
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    description: string;
  }

  const features: Feature[] = [
    {
      icon: Shield,
      title: "Multi-Sig",
      description: "Segurança avançada com múltiplas assinaturas"
    },
    {
      icon: FileText,
      title: "Proposals",
      description: "Gestão transparente de propostas"
    },
    {
      icon: Users,
      title: "Protocol",
      description: "Governança descentralizada"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Grid Pattern Background */}
      <GridPattern
        width={80}
        height={80}
        x={-1}
        y={-1}
        className="[mask-image:radial-gradient(600px_circle_at_center,white,transparent)] opacity-10"
      />
      <motion.div
        className="w-full max-w-4xl mx-auto text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Logo e Título Principal */}
        <motion.div variants={itemVariants} className="mb-16">
          <h1 className="text-7xl md:text-8xl font-light text-blue-400 mb-2 tracking-wider">
            0X
          </h1>
          <p className="text-slate-400 text-lg font-light tracking-wide">
            Multi-sig Proposal Protocol
          </p>
        </motion.div>

        {/* Botão de Entrada */}
        <motion.div variants={itemVariants}>
          <Button
            onClick={handleEnterGovernance}
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 font-medium rounded-lg transition-colors duration-200 group"
          >
            Entrar na Governança
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>


      </motion.div>
    </div>
  );
};

export default Dashboard;