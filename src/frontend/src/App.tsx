import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Footer } from "./components/Footer";
import { Navbar, type Page } from "./components/Navbar";
import { LanguageProvider } from "./context/LanguageContext";
import { UserProvider } from "./context/UserContext";
import { useActor } from "./hooks/useActor";
import { BookingsPage } from "./pages/BookingsPage";
import { CitiesPage } from "./pages/CitiesPage";
import { GuidesPage } from "./pages/GuidesPage";
import { HomePage } from "./pages/HomePage";
import { HotelsPage } from "./pages/HotelsPage";
import { NotificationsPage } from "./pages/NotificationsPage";
import { ReviewsPage } from "./pages/ReviewsPage";
import { TransportPage } from "./pages/TransportPage";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
});

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const { actor } = useActor();

  useEffect(() => {
    if (actor) {
      actor.initializeWithSeedData().catch(console.warn);
    }
  }, [actor]);

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={setCurrentPage} />;
      case "hotels":
        return <HotelsPage />;
      case "cities":
        return <CitiesPage />;
      case "guides":
        return <GuidesPage />;
      case "transport":
        return <TransportPage />;
      case "bookings":
        return <BookingsPage />;
      case "notifications":
        return <NotificationsPage />;
      case "reviews":
        return <ReviewsPage />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
      <Toaster position="top-right" richColors />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <UserProvider>
        <LanguageProvider>
          <AppContent />
        </LanguageProvider>
      </UserProvider>
    </QueryClientProvider>
  );
}
