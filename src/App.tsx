
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { TooltipProvider } from "./component/ui/tooltip";
import { Toaster } from "sonner"; // Import only sonner
import ScrollToTop from "./utlils/ScrollToTop";
import Login from "./modules/Login";
import OverView from "./features/Dashboard/OverView";
import AnalyticsPage from "./features/Analytics/Analytics";
import CommunityPage from "./features/Community/Community";
import NotFound from "./component/NotFound";
import BusinessPage from "./features/Businesses/Business";
import BusinessDetails from "./features/Businesses/BusinessDetails";



const queryClient = new QueryClient();

const App = () => (
  <>
    <TooltipProvider>
      <Toaster
        position="top-right"
        richColors
        closeButton
        expand={true}
        duration={4000}
        theme="light" // or "dark" or "system"
        toastOptions={{
          style: { fontSize: '14px' },
          className: 'my-toast',
        }}
      />

      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<OverView />} />
          <Route path="/dashboard" element={<OverView />} />

          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/business-page" element={<BusinessPage />} />
          <Route path="/business-page/:id" element={<BusinessDetails />} />



          {/* auth */}
          <Route path="/login" element={<Login />} />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </>
);

export default App;
