
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { TooltipProvider } from "./component/ui/tooltip";
import { Toaster } from "./component/ui/toaster";
import ScrollToTop from "./utlils/ScrollToTop";
import Login from "./modules/Login";
import OverView from "./features/Dashboard/OverView";
import AnalyticsPage from "./features/Analytics/Analytics";
import CommunityPage from "./features/Community/Community";

const queryClient = new QueryClient();

const App = () => (
  <>
    <TooltipProvider>
      <Toaster />

      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<OverView />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/community" element={<CommunityPage />} />

          {/* auth */}
          <Route path="/login" element={<Login />} />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          {/* <Route path="*" element={<NotFound />} /> */}
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </>
);

export default App;
