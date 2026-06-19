import { Navigate, Route, Routes } from 'react-router-dom'
import AnalysisScreen from './screens/AnalysisScreen'
import LibraryScreen from './screens/LibraryScreen'
import ProfileScreen from './screens/ProfileScreen'
import RecoverScreen from './screens/RecoverScreen'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RecoverScreen />} />
      <Route path="/analysis/:id" element={<AnalysisScreen />} />
      <Route path="/library" element={<LibraryScreen />} />
      <Route path="/profile" element={<ProfileScreen />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
