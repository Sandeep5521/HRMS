
import { useState } from "react";
import { Menu, X, LayoutDashboard, Building2, Clock, Wallet, Users, Briefcase, Calendar, HelpCircleIcon, UserRound } from "lucide-react";
import Dashboard from "./Dashboard";

interface SidebarProps {
  // Define any props you want to pass to the Sidebar component here
  page?: string; // Example prop to indicate the current page
}

const Sidebar = ({ page }: SidebarProps) => {

    // State to open/close sidebar on mobile
    const [isOpen, setIsOpen] = useState(false);

    const HandleSidebarPageLoad = () => {
        console.log('Sidebar page change requested:', page);
        // Here you can implement logic to change the page based on the button clicked in the sidebar
        // For example, you might want to call a function passed down from a parent component
        if( page === "dashboard") {
            // Load dashboard page
            return <Dashboard />;
        }
        return <></>;
    }

    return (
        <div className="min-h-screen bg-gray-100">

            {/* Mobile Header */}
            <div className="flex items-center gap-3 bg-white p-4 shadow lg:hidden">

                <button onClick={() => setIsOpen(true)}>
                    <Menu size={25} />
                </button>

                <h1 className="text-xl font-bold text-blue-600">
                    HRMS Dashboard
                </h1>

            </div>

            {/* Background Overlay for Mobile */}
            {isOpen && (
                <div
                    onClick={() => setIsOpen(false)}
                    className="fixed inset-0 z-40 bg-black/50 lg:hidden"
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
          fixed left-0 top-0 z-50 h-screen w-64
          bg-white shadow-lg transition-transform duration-300

          ${isOpen ? "translate-x-0" : "-translate-x-full"}

          lg:translate-x-0
        `}
            >

                {/* Sidebar Header */}
                <div className="flex items-center justify-between border-b p-5">

                    <div className="flex items-center gap-2">
                        <Building2 className="text-blue-600" size={28} />

                        <h2 className="text-xl font-bold text-gray-800">
                            HRMS
                        </h2>
                    </div>

                    {/* Close Button - Mobile Only */}
                    <button
                        onClick={() => setIsOpen(false)}
                        className="lg:hidden"
                    >
                        <X size={22} />
                    </button>

                </div>

                {/* Sidebar Menu */}
                <nav className="p-4">

                    <p className="mb-3 px-3 text-xs font-semibold uppercase text-gray-400">
                        Main Menu
                    </p>

                    <button
                        onClick={() => setIsOpen(false)}
                        className="flex w-full items-center gap-3 rounded-lg bg-blue-50 px-4 py-3 text-left font-medium text-blue-600"
                    >
                        <LayoutDashboard size={21} />
                        Dashboard
                    </button>

                    <button
                        onClick={() => setIsOpen(false)}
                        className="flex w-full items-center gap-3 rounded-lg bg-blue-50 px-4 py-3 text-left font-medium text-blue-600"
                    >
                        <Wallet size={21} />
                        Payroll
                    </button>


                    <button
                        onClick={() => setIsOpen(false)}
                        className="flex w-full items-center gap-3 rounded-lg bg-blue-50 px-4 py-3 text-left font-medium text-blue-600"
                    >
                        <UserRound size={21} />
                        Employee
                    </button>

                    <button
                        onClick={() => setIsOpen(false)}
                        className="flex w-full items-center gap-3 rounded-lg bg-blue-50 px-4 py-3 text-left font-medium text-blue-600"
                    >
                        <Clock size={21} />
                        Attendance
                    </button>

                    <p className="my-3 px-3 text-xs font-semibold uppercase text-gray-400">
                        Management
                    </p>

                    <button
                        onClick={() => setIsOpen(false)}
                        className="flex w-full items-center gap-3 rounded-lg bg-blue-50 px-4 py-3 text-left font-medium text-blue-600"
                    >
                        <Briefcase size={21} />
                        Jobs
                    </button>


                    <button
                        onClick={() => setIsOpen(false)}
                        className="flex w-full items-center gap-3 rounded-lg bg-blue-50 px-4 py-3 text-left font-medium text-blue-600"
                    >
                        <Users size={21} />
                        Candidate
                    </button>

                    <button
                        onClick={() => setIsOpen(false)}
                        className="flex w-full items-center gap-3 rounded-lg bg-blue-50 px-4 py-3 text-left font-medium text-blue-600"
                    >
                        <Calendar size={21} />
                        Calendar
                    </button>

                    <p className="my-3 px-3 text-xs font-semibold uppercase text-gray-400">
                        Support
                    </p>

                    <button
                        onClick={() => setIsOpen(false)}
                        className="flex w-full items-center gap-3 rounded-lg bg-blue-50 px-4 py-3 text-left font-medium text-blue-600"
                    >
                        <HelpCircleIcon size={21} />
                        Help Center
                    </button>

                </nav>

            </aside>

            {/* Main Content */}
            <HandleSidebarPageLoad /> {/* it is the main content of the page, which will be displayed next to the sidebar on larger screens and below the header on mobile screens. */}

        </div>
    );
};

export default Sidebar;