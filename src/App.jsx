import { Navigate, Route, Routes } from 'react-router';

import { LanguageProvider } from './i18n/LanguageContext.jsx';
import { PageTransitionProvider } from './components/PageTransition.jsx';
import { ToastProvider } from './components/Toast.jsx';
import LangSwitcher from './components/LangSwitcher.jsx';
import HomePage from './pages/HomePage.jsx';
import ContactPage from './pages/ContactPage.jsx';

export default function App() {
  return (
    <LanguageProvider>
      <ToastProvider>
        <PageTransitionProvider>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/kontakt" element={<ContactPage />} />
            {/* stary adres podstrony kontaktu */}
            <Route path="/contact.html" element={<Navigate to="/kontakt" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <LangSwitcher />
        </PageTransitionProvider>
      </ToastProvider>
    </LanguageProvider>
  );
}
