import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import CustomerPortal from "@/pages/customer/Portal";
import CustomerReservations from "@/pages/customer/Reservations";
import CustomerProfile from "@/pages/customer/Profile";
import CustomerMessages from "@/pages/customer/Messages";
import CustomerDocuments from "@/pages/customer/Documents";
import { Route, Switch } from "wouter";
import AdminDashboard from "@/pages/admin/Dashboard";
import AdminReservations from "@/pages/admin/Reservations";
import AdminAnalysisRequests from "@/pages/admin/AnalysisRequests";
import AdminInventoryManagement from "@/pages/admin/InventoryManagement";
import AdminSettings from "@/pages/admin/Settings";
import AdminMessages from "@/pages/admin/Messages";
import AdminProfile from "@/pages/admin/Profile";
import AdminEmailSettings from "@/pages/admin/EmailSettings";
import AdminReports from "@/pages/admin/Reports";
import AdminSMSSettings from "@/pages/admin/SMSSettings";
import AdminSMSCampaigns from "@/pages/admin/SMSCampaigns";
import AdminFeedback from "@/pages/admin/Feedback";
import AdminABTesting from "@/pages/admin/ABTesting";
import AdminAppointments from "@/pages/admin/Appointments";
import AdminGoogleIntegration from "@/pages/admin/GoogleIntegration";
import AdminTeam from "@/pages/admin/Team";
import AdminAvailability from "@/pages/admin/Availability";
import AdminFollowUps from "@/pages/admin/FollowUps";
import AdminLeaderboard from "@/pages/admin/Leaderboard";
import AdminLoyalty from "@/pages/admin/Loyalty";
import CustomerSettings from "@/pages/CustomerSettings";
import RescheduleAppointment from "@/pages/RescheduleAppointment";
import CancelAppointment from "@/pages/CancelAppointment";
import RepDashboard from "@/pages/admin/RepDashboard";
import BookingAnalytics from "@/pages/admin/BookingAnalytics";
import ErrorBoundary from "./components/ErrorBoundary";
import Navigation from "./components/Navigation";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "@/pages/HomeNew";
import Inventory from "./pages/Inventory";
import Confirmation from "./pages/Confirmation";
import BookWithRep from "./pages/BookWithRep";
import Commissions from "@/pages/admin/Commissions";
import Surveys from "@/pages/admin/Surveys";
import Survey from "@/pages/Survey";
import Retention from "@/pages/admin/Retention";
import AdminAnalytics from "@/pages/admin/Analytics";
import LoyaltyJoin from "@/pages/customer/LoyaltyJoin";
import LoyaltyRules from "@/pages/admin/LoyaltyRules";
import FundingProgram from "@/pages/FundingProgram";
import HowItWorks from "@/pages/HowItWorks";
import CreditReadyFeatures from "@/pages/CreditReadyFeatures";
import PrivateInventory from "@/pages/PrivateInventory";
import FAQs from "@/pages/FAQs";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/"} component={Home} />
       <Route path={"confirmation/:id"} component={Confirmation} />
      <Route path={"book/:repSlug"} component={BookWithRep} />
      <Route path={"reschedule/:token"} component={RescheduleAppointment} />
      <Route path={"cancel/:token"} component={CancelAppointment} />
      <Route path={"/inventory"} component={Inventory} />
      <Route path={"/settings"} component={CustomerSettings} />
      <Route path={"/admin"} component={AdminDashboard} />     <Route path="/portal/reservations" component={CustomerReservations} />
      <Route path="/portal/profile" component={CustomerProfile} />
      <Route path="/portal/messages" component={CustomerMessages} />
      <Route path="/portal/documents" component={CustomerDocuments} />
      <Route path={"/admin"} component={AdminDashboard} />
      <Route path={"/admin/reservations"} component={AdminReservations} />
      <Route path={"/admin/analysis-requests"} component={AdminAnalysisRequests} />
      <Route path={"/admin/inventory"} component={AdminInventoryManagement} />
      <Route path={"/admin/settings"} component={AdminSettings} />
      <Route path={"/admin/settings/emails"} component={AdminEmailSettings} />
      <Route path={"/admin/reports"} component={AdminReports} />
      <Route path={"/admin/settings/sms"} component={AdminSMSSettings} />
      <Route path={"/admin/campaigns"} component={AdminSMSCampaigns} />
      <Route path={"/admin/feedback"} component={AdminFeedback} />      <Route path={"/admin/abtesting"} component={AdminABTesting} />      <Route path={"/admin/appointments"} component={AdminAppointments} />
      <Route path={"/admin/settings/google"} component={AdminGoogleIntegration} />
      <Route path={"admin/team"} component={AdminTeam} />
      <Route path={"admin/rep-dashboard"} component={RepDashboard} />
      <Route path={"admin/booking-analytics"} component={BookingAnalytics} />
      <Route path={"admin/availability"} component={AdminAvailability} />
      <Route path={"admin/follow-ups"} component={AdminFollowUps} />
      <Route path={"admin/messages"} component={AdminMessages} />
      <Route path={"admin/profile"} component={AdminProfile} />
      <Route path={"admin/commissions"} component={Commissions} />
      <Route path={"admin/surveys"} component={Surveys} />
      <Route path={"admin/leaderboard"} component={AdminLeaderboard} />
      <Route path={"admin/loyalty"} component={AdminLoyalty} />
      <Route path={"admin/loyalty-rules"} component={LoyaltyRules} />
      <Route path={"admin/retention"} component={Retention} />
      <Route path={"admin/analytics"} component={AdminAnalytics} />
      <Route path={"loyalty/join"} component={LoyaltyJoin} />
      <Route path={"funding-program"} component={FundingProgram} />
      <Route path={"home-new"} component={Home} />
      <Route path={"how-it-works"} component={HowItWorks} />
      <Route path={"credit-ready-features"} component={CreditReadyFeatures} />
      <Route path={"private-inventory"} component={PrivateInventory} />
      <Route path={"faqs"} component={FAQs} />
      <Route path={"survey/:token"} component={Survey} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Navigation />
          <main className="pt-32">
            <Router />
          </main>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
