import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Basketball from "./pages/Basketball";
import Soccer from "./pages/Soccer";
import Volleyball from "./pages/Volleyball";
import Baseball from "./pages/Baseball";
import Softball from "./pages/Softball";
import Football from "./pages/Football";
import Cheer from "./pages/Cheer";
import Tournaments from "./pages/Tournaments";
import CampsClinics from "./pages/CampsClinics";
import PerformanceTraining from "./pages/PerformanceTraining";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/basketball" element={<Basketball />} />
          <Route path="/basketball/*" element={<Basketball />} />
          <Route path="/soccer" element={<Soccer />} />
          <Route path="/soccer/*" element={<Soccer />} />
          <Route path="/volleyball" element={<Volleyball />} />
          <Route path="/volleyball/*" element={<Volleyball />} />
          <Route path="/baseball" element={<Baseball />} />
          <Route path="/baseball/*" element={<Baseball />} />
          <Route path="/softball" element={<Softball />} />
          <Route path="/football" element={<Football />} />
          <Route path="/football/*" element={<Football />} />
          <Route path="/cheer" element={<Cheer />} />
          <Route path="/cheer/*" element={<Cheer />} />
          <Route path="/tournaments" element={<Tournaments />} />
          <Route path="/tournaments/*" element={<Tournaments />} />
          <Route path="/camps-clinics" element={<CampsClinics />} />
          <Route path="/performance-training" element={<PerformanceTraining />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
