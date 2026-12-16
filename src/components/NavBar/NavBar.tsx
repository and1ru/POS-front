import { useAuthContext } from "../../context/authContext/authContext";
import { LogOut } from "../LogOut/LogOut";
import { NavBarLi } from "../NavBarLi/NavBarLi";

export const NavBar = () => {
    const { authContext: { role } } = useAuthContext()

    return (
        <nav className="col-span-3 row-span-14 p-3">
            <NavBarLi address="/private/dashboard" title="Dashboard" />
            <NavBarLi address="/private/history" title="History" />
            { role === "admin" || role === "owner" ? <NavBarLi address="/private/inventory" title="Inventory" /> : null }
            { role === "admin" || role === "owner" ? <NavBarLi address="/private/statistics" title="statistics" /> : null }
            { role === "owner" ? <NavBarLi address="/private/create-product" title="Create Product" /> : null}
            { role === "owner" ? <NavBarLi address="/private/createBranch" title="Create Branch" /> : null }
            { role === "admin" || role === "owner" ? <NavBarLi address="/private/manage-employees" title="Manage Employees" /> : null }
            { role === "admin" || role === "owner" ? <NavBarLi address="/private/hire" title="Hire" /> : null }
            { role === "cashier" ? <NavBarLi address="/private/sell" title="Sell" /> : null }
            <LogOut />
        </nav>
    );
};
