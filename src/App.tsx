import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ScrollToTop } from "./components/ScrollToTop";
import { HelmetProvider } from "react-helmet-async";
import { MotionConfig } from "motion/react";
import Index from "./pages/Index";
import Profiles from "./pages/Profiles";
import Pricing from "./pages/Pricing";
import Register from "./pages/Register";
import Contact from "./pages/Contact";
import Auth from "./pages/Auth";
import Blog from "./pages/Blog";
import BlogDetail from "./pages/BlogDetail";
import AdminDashboard from "./pages/AdminDashboard";
import AboutUs from "./pages/AboutUs";
import Terms from "./pages/Terms";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import NotFound from "./pages/NotFound";
import MemberLogin from "./pages/MemberLogin";
import MemberDashboard from "./pages/MemberDashboard";
import PremiumDashboard from "./pages/PremiumDashboard";
import { MemberProtectedRoute } from "./components/MemberProtectedRoute";
import { WhatsAppFloatingButton } from "./components/WhatsAppFloatingButton";
import { ErrorBoundary } from "./components/ErrorBoundary";
import SeoLandingPage from "./pages/SeoLandingPage";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <MotionConfig reducedMotion="user">
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ErrorBoundary>
              <ScrollToTop />
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/about-us" element={<AboutUs />} />
                <Route path="/profiles" element={<Profiles />} />
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/register" element={<Register />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:slug" element={<BlogDetail />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/privacy" element={<PrivacyPolicy />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/member/login" element={<MemberLogin />} />
                <Route path="/member/dashboard" element={<MemberProtectedRoute><MemberDashboard /></MemberProtectedRoute>} />
                <Route path="/member/premium" element={<MemberProtectedRoute><PremiumDashboard /></MemberProtectedRoute>} />
                <Route path="/muslim-brides" element={<SeoLandingPage slug="muslim-brides" />} />
                <Route path="/muslim-grooms" element={<SeoLandingPage slug="muslim-grooms" />} />
                <Route path="/muslim-matrimony-delhi" element={<SeoLandingPage slug="muslim-matrimony-delhi" />} />
                <Route path="/muslim-matrimony-mumbai" element={<SeoLandingPage slug="muslim-matrimony-mumbai" />} />
                <Route path="/muslim-matrimony-kolkata" element={<SeoLandingPage slug="muslim-matrimony-kolkata" />} />
                <Route path="/muslim-matrimony-hyderabad" element={<SeoLandingPage slug="muslim-matrimony-hyderabad" />} />
                <Route path="/muslim-matrimony-lucknow" element={<SeoLandingPage slug="muslim-matrimony-lucknow" />} />
                <Route path="/muslim-matrimony-patna" element={<SeoLandingPage slug="muslim-matrimony-patna" />} />
                <Route path="/muslim-matrimony-ranchi" element={<SeoLandingPage slug="muslim-matrimony-ranchi" />} />
                <Route path="/muslim-matrimony-dhanbad" element={<SeoLandingPage slug="muslim-matrimony-dhanbad" />} />
                <Route path="/muslim-matrimony-bangalore" element={<SeoLandingPage slug="muslim-matrimony-bangalore" />} />
                <Route path="/muslim-matrimony-chennai" element={<SeoLandingPage slug="muslim-matrimony-chennai" />} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
              <WhatsAppFloatingButton />
            </ErrorBoundary>
          </BrowserRouter>
        </MotionConfig>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
