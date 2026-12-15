import { LogOut } from "./LogOut/LogOut";
import { NavBarLi } from "./NavBarLi/NavBarLi";

export const NavBar = () => {
    return (
        <nav className="col-span-3 row-span-14 p-3">
            <NavBarLi address="/private/dashboard" title="Dashboard" />
            <NavBarLi address="/private/history" title="History" />
            <NavBarLi address="/private/inventory" title="Inventory" />
            <NavBarLi address="/private/statistics" title="statistics" />
            <NavBarLi address="/private/create-product" title="Create Product" />
            <NavBarLi address="/private/createBranch" title="Create Branch" />
            <NavBarLi address="/private/manage-employees" title="Manage Employees" />
            <NavBarLi address="/private/hire" title="Hire" />
            <LogOut />
        </nav>
    );
};
