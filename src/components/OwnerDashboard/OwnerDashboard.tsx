import { useHistory } from "../../customHooks/useHistory/useHistory";
import { GreetingDashboard } from "../GreetingDashboard/GreetingDashboard";
import { HistoryCard } from "../HistoryCard/HistoryCard";
import { HistoryDashboard } from "../HistoryDashboard/HistoryDashboard";
import { SaleSummary } from "../SaleSummary/SaleSummary";

export const OwnerDashboard = () => {
  const { data, error } = useHistory("today")
  if (error || !data) return <p>error</p>
  return (
    <div className="px-20 py-10">
      <GreetingDashboard />
      <SaleSummary />
      <HistoryDashboard />
    </div>
  );
};
