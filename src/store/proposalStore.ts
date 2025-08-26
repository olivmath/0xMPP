import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

// Interfaces
interface Proposal {
  id: string;
  name: string;
  requiredSignatures: number;
  signatures: string[];
  createdAt: string;
  qrCode: string;
}

interface ProposalStore {
  proposals: Proposal[];
  currentProposal: Proposal | null;
  createProposal: (name: string, requiredSignatures: string) => Proposal;
  signProposal: (proposalId: string, signerAddress: string) => void;
  getProposalById: (id: string) => Proposal | undefined;
  setCurrentProposal: (proposal: Proposal | null) => void;
  getProposalProgress: (proposal: Proposal | null) => number;
  isProposalComplete: (proposal: Proposal | null) => boolean;
}

const useProposalStore = create<ProposalStore>()(
  persist(
    (set, get) => ({
      proposals: [],
      currentProposal: null,
      
      // Criar nova proposta
      createProposal: (name: string, requiredSignatures: string): Proposal => {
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
      signProposal: (proposalId: string, signerAddress: string): void => {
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
      getProposalById: (id: string): Proposal | undefined => {
        const { proposals } = get();
        return proposals.find(proposal => proposal.id === id);
      },
      
      // Definir proposta atual
      setCurrentProposal: (proposal: Proposal | null): void => {
        set({ currentProposal: proposal });
      },
      
      // Calcular progresso da proposta
      getProposalProgress: (proposal: Proposal | null): number => {
        if (!proposal) return 0;
        return (proposal.signatures.length / proposal.requiredSignatures) * 100;
      },
      
      // Verificar se proposta está completa
      isProposalComplete: (proposal: Proposal | null): boolean => {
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