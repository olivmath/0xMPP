import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from './ui/button';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  const handleEnterGovernance = () => {
    navigate('/proposals');
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6">
      <motion.div
        className="w-full max-w-2xl mx-auto text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Logo e Título Principal */}
        <div className="mb-12">
          <motion.h1 
            className="text-6xl md:text-7xl font-extralight text-slate-900 mb-4 tracking-tight"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            0xMPP
          </motion.h1>
          <motion.p 
            className="text-slate-600 text-lg font-light tracking-wide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Multi-signature Proposal Protocol
          </motion.p>
        </div>

        {/* Botão de Entrada */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Button
            onClick={handleEnterGovernance}
            size="lg"
            className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 text-base font-medium rounded-full transition-all duration-300 group shadow-lg hover:shadow-xl"
          >
            Acessar Protocolo
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </Button>
        </motion.div>

        {/* Indicador sutil */}
        <motion.div 
          className="mt-16 text-xs text-slate-400 font-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          Governança descentralizada simplificada
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Dashboard;