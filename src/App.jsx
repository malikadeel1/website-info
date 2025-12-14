import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import SpeedTest from './pages/SpeedTest';
import SiteInspector from './pages/SiteInspector';
import WebsiteTechnology from './pages/WebsiteTechnology';
import Home from './pages/Home';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/speed" element={<SpeedTest />} />
          <Route path="/inspector" element={<SiteInspector />} />
          <Route path="/technology" element={<WebsiteTechnology />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
