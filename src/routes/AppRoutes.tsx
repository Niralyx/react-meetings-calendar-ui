import { Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "../components/layout/AppLayout";
import { MeetingsPage } from "../pages/Meetings/MeetingsPage";
import { PlaceholderPage } from "../pages/Placeholder/PlaceholderPage";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Navigate to="/meetings" replace />} />
        <Route path="/meetings" element={<MeetingsPage />} />
        <Route path="/agents" element={<PlaceholderPage />} />
        <Route path="/dashboard" element={<PlaceholderPage />} />
        <Route path="/inbox" element={<PlaceholderPage />} />
        <Route path="/messages" element={<PlaceholderPage />} />
        <Route path="/emails" element={<PlaceholderPage />} />
        <Route path="/tasks" element={<PlaceholderPage />} />
        <Route path="/notes" element={<PlaceholderPage />} />
        <Route path="/whiteboards" element={<PlaceholderPage />} />
        <Route path="/leads" element={<PlaceholderPage />} />
        <Route path="/customers" element={<PlaceholderPage />} />
        <Route path="/quotes" element={<PlaceholderPage />} />
        <Route path="/contracts" element={<PlaceholderPage />} />
        <Route path="/products" element={<PlaceholderPage />} />
        <Route path="/network" element={<PlaceholderPage />} />
        <Route path="/helpdesk" element={<PlaceholderPage />} />
        <Route path="/documents" element={<PlaceholderPage />} />
        <Route path="/workflows" element={<PlaceholderPage />} />
        <Route path="/finance/invoices" element={<PlaceholderPage />} />
        <Route path="/finance/balances" element={<PlaceholderPage />} />
        <Route path="/finance/transactions" element={<PlaceholderPage />} />
        <Route path="/app-library" element={<PlaceholderPage />} />
        <Route path="/themes" element={<PlaceholderPage />} />
        <Route path="/settings" element={<PlaceholderPage />} />
        <Route path="/more" element={<PlaceholderPage />} />
        <Route path="*" element={<PlaceholderPage />} />
      </Route>
    </Routes>
  );
}
