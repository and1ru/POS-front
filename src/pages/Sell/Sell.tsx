import { Cart } from "../../components/Cart/Cart";
import { useAuthContext } from "../../context/authContext/authContext";

export const Sell = () => {
  const { authContext: { role } } = useAuthContext()
  
  if(role !== "cashier"){
    return <p>you cannot see this page</p>
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <div className="w-80 h-screen border-r border-gray-200 bg-white p-4">
        <Cart />
      </div>
      <main className="flex-1 p-6 overflow-y-auto">
      </main>
    </div>
  );
};