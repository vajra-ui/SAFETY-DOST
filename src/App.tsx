import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/lib/auth-context";

import Splash from "./pages/Splash";
import Index from "./pages/Index";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

/* ---------------- Protected Route ---------------- */
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

/* ---------------- Login Route ---------------- */
function LoginRoute() {
  const { user } = useAuth();
  if (user) return <Navigate to="/home" replace />;
  return <Login />;
}

/* ---------------- App ---------------- */
const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        {/* ✅ FIXED ROOT CONTAINER */}
        <div className="h-screen w-screen overflow-hidden bg-background">
          <Toaster />
          <Sonner />

          {/* ✅ HashRouter = BEST for Android WebView */}
          <HashRouter>
            <Routes>
              {/* Splash Screen */}
              <Route path="/" element={<Splash />} />

              {/* Login Page */}
              <Route path="/login" element={<LoginRoute />} />

              {/* Protected Home */}
              <Route
                path="/home"
                element={
                  <ProtectedRoute>
                    <Index />
                  </ProtectedRoute>
                }
              />

              {/* 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </HashRouter>
        </div>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;