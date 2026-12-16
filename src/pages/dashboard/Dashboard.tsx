
import { OwnerDashboard } from "../../components/OwnerDashboard/OwnerDashboard";
import { RootDashboard } from "../../components/RootDashboard/RootDashboard";
import { useAuthContext } from "../../context/authContext/authContext";

export const Dashboard = () => {
  const { authContext: { role } } = useAuthContext()

  switch (role) {
    case "root":
      return <RootDashboard />

    case "owner":
      return <OwnerDashboard />

    // case "admin":
    //   return <AdminDashboard />

    // case "cashier":
    //   return <CashierDashboard />
  }
};