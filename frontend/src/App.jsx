import React from 'react';
import MachinePage from './pages/MachinePage';
import ClaimPage from './pages/ClaimPage';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

export default function App() {
  return (
    <div className="app-root">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MachinePage />} />
          <Route path="/claim/:token" element={<ClaimPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
