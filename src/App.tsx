import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import ProposalsList from './components/ProposalsList';
import CreateProposal from './components/CreateProposal';
import ProposalDetails from './components/ProposalDetails';
import SignProposal from './components/SignProposal';
import './App.css';

function App(): React.JSX.Element {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/proposals" element={<ProposalsList />} />
          <Route path="/create-proposal" element={<CreateProposal />} />
          <Route path="/proposal/:id" element={<ProposalDetails />} />
          <Route path="/sign/:id" element={<SignProposal />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
