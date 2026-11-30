import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import LeavePage from './pages/Leave/LeavePage';
import TimesheetPage from './pages/Timesheet/TimesheetPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/leave" element={<LeavePage />} />
        <Route path="/timesheet" element={<TimesheetPage />} />
        {/* Add one route per module */}
      </Routes>
    </BrowserRouter>
  );
}
export default App;