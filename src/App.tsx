import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { Admin } from './pages/Admin';
import { LanguageProvider } from './language';
import './language.css';

export default function App() {
  return (
    <LanguageProvider><BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/:guestName" element={<Home />} />
      </Routes>
    </BrowserRouter></LanguageProvider>
  );
}
