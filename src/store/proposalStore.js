import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

const useProposalStore = create(
  persist(
    (set, get) => ({
      proposals: [],
      currentProposal: null,
      
      // Criar nova proposta
      createProposal: (name, requiredSignatures) => {
        const newProposal = {
          id: Date.now().toString(),
          name,
          requiredSignatures: parseInt(requiredSignatures),
          signatures: [],
          createdAt: new Date().toISOString(),
          qrCode: `${window.location.origin}/sign/${Date.now().toString()}`
        };
        
        set((state) => ({
          proposals: [...state.proposals, newProposal],
          currentProposal: newProposal
        }));
        
        return newProposal;
      },
      
      // Assinar proposta
      signProposal: (proposalId, signerAddress) => {
        set((state) => ({
          proposals: state.proposals.map(proposal => {
            if (proposal.id === proposalId) {
              // Verificar se já assinou
              if (proposal.signatures.includes(signerAddress)) {
                return proposal;
              }
              
              return {
                ...proposal,
                signatures: [...proposal.signatures, signerAddress]
              };
            }
            return proposal;
          })
        }));
      },
      
      // Buscar proposta por ID
      getProposalById: (id) => {
        const { proposals } = get();
        return proposals.find(proposal => proposal.id === id);
      },
      
      // Definir proposta atual
      setCurrentProposal: (proposal) => {
        set({ currentProposal: proposal });
      },
      
      // Calcular progresso da proposta
      getProposalProgress: (proposal) => {
        if (!proposal) return 0;
        return (proposal.signatures.length / proposal.requiredSignatures) * 100;
      },
      
      // Verificar se proposta está completa
      isProposalComplete: (proposal) => {
        if (!proposal) return false;
        return proposal.signatures.length >= proposal.requiredSignatures;
      }
    }),
    {
      name: 'proposal-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default useProposalStore;