// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// import "./index.css";
// import "swiper/swiper-bundle.css";
// import "simplebar-react/dist/simplebar.min.css";
// import App from "./App.tsx";
// import { AppWrapper } from "./components/common/PageMeta.tsx";
// import { ThemeProvider } from "./context/ThemeContext.tsx";
// import Footer from "./components/footer/Footer.tsx";
// import Index from './index.tsx'

// createRoot(document.getElementById("root")!).render(
//   <StrictMode>
//     <ThemeProvider>
//       <AppWrapper>
//         <App />
//         <Footer/>
//       </AppWrapper>
//     </ThemeProvider>
//   </StrictMode>
// );


import React from 'react';
import ReactDOM from 'react-dom/client';
import AppRoute from './routes/AppRoutes';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from "./context/ThemeContext.tsx";
import { AppWrapper } from "./components/common/PageMeta.tsx";
import './index.css';
import App from "./App.tsx";
import { ToastProvider } from './context/ToastContext'
import './utils/languageUtils/i18n.tsx'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider>
    <ThemeProvider>
      <AppWrapper>
          <ToastProvider>
          <AppRoute />
          {/* <App /> */}
          </ToastProvider>
      </AppWrapper>
    </ThemeProvider>
    </AuthProvider>
  </React.StrictMode>
);