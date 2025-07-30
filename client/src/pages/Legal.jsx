
import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import TermsAndCondition from '../components/Leagal/TermsAndConditions';
import PrivacyPolicy from '../components/Leagal/PrivacyPolicy';
import RefundPolicy from '../components/Leagal/RefundPolicy';

const Legal = () => {
  const location = useLocation();

  return (
    <Routes location={location}>
      <Route path="terms-policy" element={<TermsAndCondition />} />
      <Route path="privacy-policy" element={<PrivacyPolicy />} />
      <Route path="refund-policy" element={<RefundPolicy />} />
      
    </Routes>
  );
};

export default Legal;

