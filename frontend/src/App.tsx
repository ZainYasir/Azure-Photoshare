import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CreatorPage from './pages/CreatorPage';
import ConsumerPage from './pages/ConsumerPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/creator" element={<CreatorPage />} />
        <Route path="/consumer" element={<ConsumerPage />} />
      </Routes>
    </Router>
  );
}

export default App;
