import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Haircare from "./pages/Haircare";
import Login from "./pages/Login";
import Review from "./pages/Review";
import Signup from "./pages/Signup";
import Skincare from "./pages/Skincare";
import ExtraTips from "./pages/ExtraTips";
import NotFound from "./pages/NotFound";

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
  <Route path="/haircare" element={<Haircare />} />
      <Route path="/login" element={<Login />} />
      <Route path="/review" element={<Review />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/skincare" element={<Skincare />} />
      <Route path="/extra-tips" element={<ExtraTips />} />
      {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

export default App;
