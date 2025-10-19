import LandingPages from "./pages/LandingPages"
import GeneratePage from './pages/GeneratePage'
import Header from './components/header'
import { Routes, Route } from "react-router-dom"

const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<LandingPages />} />
        <Route path="/generate" element={<GeneratePage />} />
      </Routes>
    </>
  )
}

export default App
