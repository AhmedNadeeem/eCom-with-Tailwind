import { BrowserRouter, Routes, Route } from "react-router-dom"
import Layout from "./Layout"
import Home from "./pages/Home"
import AboutUs from "./pages/AboutUs"
import Checkout from "./pages/Checkout"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout/>}>
          <Route element={<Home/>} />
          <Route path="/about" element={<AboutUs/>} />
          <Route path="/checkout" element={<Checkout/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
