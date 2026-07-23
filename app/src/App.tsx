import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import PersonaList from './pages/PersonaList'
import Confidants from './pages/Confidants'
import Calendar from './pages/Calendar'
import Palaces from './pages/Palaces'
import Battle from './pages/Battle'
import VelvetRoom from './pages/VelvetRoom'
import SocialStats from './pages/SocialStats'
import Difficulty from './pages/Difficulty'
import Collectibles from './pages/Collectibles'
import School from './pages/School'
import Equipment from './pages/Equipment'
import Bosses from './pages/Bosses'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="persona" element={<PersonaList />} />
        <Route path="confidants" element={<Confidants />} />
        <Route path="calendar" element={<Calendar />} />
        <Route path="palaces" element={<Palaces />} />
        <Route path="battle" element={<Battle />} />
        <Route path="velvet-room" element={<VelvetRoom />} />
        <Route path="social-stats" element={<SocialStats />} />
        <Route path="difficulty" element={<Difficulty />} />
        <Route path="collectibles" element={<Collectibles />} />
        <Route path="school" element={<School />} />
        <Route path="equipment" element={<Equipment />} />
        <Route path="bosses" element={<Bosses />} />
      </Route>
    </Routes>
  )
}
