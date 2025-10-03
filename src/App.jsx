import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Calendar from './pages/Calendar';
import Counter from './pages/Counter';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Calendar />} />
          <Route path="/counter" element={<Counter />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;