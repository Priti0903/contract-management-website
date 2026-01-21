import { BrowserRouter, Routes, Route } from "react-router-dom"
import Dashboard from "./pages/Dashboard"
import BlueprintBuilder from "./pages/BlueprintBuilder"
import ContractCreator from "./pages/ContractCreator"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Dashboard */}
        <Route path="/" element={<Dashboard />} />

        {/* Blueprint Builder */}
        <Route path="/blueprints" element={<BlueprintBuilder />} />

        {/* Contract Creator */}
        <Route
          path="/contract/:id"
          element={<ContractCreator />}
        />
      </Routes>
    </BrowserRouter>
  )
}
