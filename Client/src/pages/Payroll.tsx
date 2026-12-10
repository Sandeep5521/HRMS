
import {
    Wallet,
    CircleDollarSign,
    Clock,
    Users,
    Search,
    CalendarDays,
    Eye,
    Download
} from "lucide-react";

const Payroll = () => {

    const payrollData = [
        {
            id: "EMP001",
            name: "John Doe",
            department: "Development",
            basicSalary: "₹45,000",
            allowances: "₹10,000",
            deductions: "₹5,000",
            netSalary: "₹50,000",
            date: "01 Dec 2026",
            status: "Paid"
        },
        {
            id: "EMP002",
            name: "Sarah Wilson",
            department: "Human Resources",
            basicSalary: "₹55,000",
            allowances: "₹12,000",
            deductions: "₹7,000",
            netSalary: "₹60,000",
            date: "01 Dec 2026",
            status: "Paid"
        },
        {
            id: "EMP003",
            name: "Michael Smith",
            department: "Finance",
            basicSalary: "₹35,000",
            allowances: "₹8,000",
            deductions: "₹3,000",
            netSalary: "₹40,000",
            date: "05 Dec 2026",
            status: "Pending"
        },
        {
            id: "EMP004",
            name: "Emily Johnson",
            department: "Design",
            basicSalary: "₹40,000",
            allowances: "₹10,000",
            deductions: "₹5,000",
            netSalary: "₹45,000",
            date: "05 Dec 2026",
            status: "Processing"
        },
        {
            id: "EMP005",
            name: "David Brown",
            department: "Marketing",
            basicSalary: "₹30,000",
            allowances: "₹7,000",
            deductions: "₹2,000",
            netSalary: "₹35,000",
            date: "01 Dec 2026",
            status: "Paid"
        }
    ];

    const summaryCards = [
        {
            title: "Total Payroll",
            amount: "₹2,80,000",
            subtitle: "Current month payroll",
            icon: Wallet,
            color: "bg-blue-100 text-blue-600"
        },
        {
            title: "Total Paid",
            amount: "₹1,45,000",
            subtitle: "Successfully paid",
            icon: CircleDollarSign,
            color: "bg-green-100 text-green-600"
        },
        {
            title: "Pending Payments",
            amount: "₹85,000",
            subtitle: "Awaiting payment",
            icon: Clock,
            color: "bg-orange-100 text-orange-600"
        },
        {
            title: "Total Employees",
            amount: "05",
            subtitle: "Employees in payroll",
            icon: Users,
            color: "bg-purple-100 text-purple-600"
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:ml-64">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">

                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        Payroll Management
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Manage employee salaries and payroll records.
                    </p>
                </div>

                <button className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-lg hover:bg-blue-700 cursor-pointer" onClick={() => alert('Download report functionality not implemented yet.')}>
                    <Download size={18} />
                    Download Report
                </button>

            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">

                {summaryCards.map((card, index) => {
                    const Icon = card.icon;

                    return (
                        <div
                            key={index}
                            className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm"
                        >
                            <div className="flex justify-between items-center">

                                <div>
                                    <p className="text-sm text-gray-500">
                                        {card.title}
                                    </p>

                                    <h2 className="text-2xl font-bold text-gray-800 mt-2">
                                        {card.amount}
                                    </h2>
                                </div>

                                <div className={`p-3 rounded-lg ${card.color}`}>
                                    <Icon size={24} />
                                </div>

                            </div>

                            <p className="text-xs text-gray-400 mt-3">
                                {card.subtitle}
                            </p>
                        </div>
                    );
                })}

            </div>

            {/* Payroll Summary */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 mb-6">

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

                    <div>
                        <h2 className="text-lg font-semibold text-gray-800">
                            Payroll Summary
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">
                            Overview of the current payroll cycle.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600">
                        <CalendarDays size={18} />
                        December 2026
                    </div>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">

                    <div className="bg-blue-50 rounded-lg p-4">
                        <p className="text-sm text-gray-500">Gross Salary</p>
                        <h3 className="text-xl font-bold text-gray-800 mt-2">
                            ₹3,22,000
                        </h3>
                    </div>

                    <div className="bg-red-50 rounded-lg p-4">
                        <p className="text-sm text-gray-500">Total Deductions</p>
                        <h3 className="text-xl font-bold text-red-600 mt-2">
                            ₹22,000
                        </h3>
                    </div>

                    <div className="bg-green-50 rounded-lg p-4">
                        <p className="text-sm text-gray-500">Net Salary</p>
                        <h3 className="text-xl font-bold text-green-600 mt-2">
                            ₹3,00,000
                        </h3>
                    </div>

                </div>

            </div>

            {/* Employee Payroll Table */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm">

                <div className="p-5 border-b border-gray-100">

                    <h2 className="text-lg font-semibold text-gray-800">
                        Employee Payroll
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                        Salary details and payment information.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3 mt-5">

                        <div className="relative flex-1">
                            <Search
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="text"
                                placeholder="Search employee..."
                                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none"
                            />
                        </div>

                        <div className="border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-600">
                            All Status
                        </div>

                    </div>

                </div>

                <div className="overflow-x-auto">

                    <table className="w-full text-sm text-left">

                        <thead className="bg-gray-50 text-gray-600">
                            <tr>
                                <th className="px-5 py-4">Employee</th>
                                <th className="px-5 py-4">Department</th>
                                <th className="px-5 py-4">Basic Salary</th>
                                <th className="px-5 py-4">Allowances</th>
                                <th className="px-5 py-4">Deductions</th>
                                <th className="px-5 py-4">Net Salary</th>
                                <th className="px-5 py-4">Payment Date</th>
                                <th className="px-5 py-4">Status</th>
                                <th className="px-5 py-4 text-center">Action</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">

                            {payrollData.map((employee) => (

                                <tr
                                    key={employee.id}
                                    className="hover:bg-gray-50"
                                >

                                    <td className="px-5 py-4 whitespace-nowrap">
                                        <p className="font-medium text-gray-800">
                                            {employee.name}
                                        </p>
                                        <p className="text-xs text-gray-400 mt-1">
                                            {employee.id}
                                        </p>
                                    </td>

                                    <td className="px-5 py-4 text-gray-600 whitespace-nowrap">
                                        {employee.department}
                                    </td>

                                    <td className="px-5 py-4 whitespace-nowrap">
                                        {employee.basicSalary}
                                    </td>

                                    <td className="px-5 py-4 text-green-600 whitespace-nowrap">
                                        {employee.allowances}
                                    </td>

                                    <td className="px-5 py-4 text-red-500 whitespace-nowrap">
                                        {employee.deductions}
                                    </td>

                                    <td className="px-5 py-4 font-semibold text-gray-800 whitespace-nowrap">
                                        {employee.netSalary}
                                    </td>

                                    <td className="px-5 py-4 text-gray-600 whitespace-nowrap">
                                        {employee.date}
                                    </td>

                                    <td className="px-5 py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                            employee.status === "Paid"
                                                ? "bg-green-100 text-green-700"
                                                : employee.status === "Pending"
                                                ? "bg-orange-100 text-orange-700"
                                                : "bg-blue-100 text-blue-700"
                                        }`}>
                                            {employee.status}
                                        </span>
                                    </td>

                                    <td className="px-5 py-4 text-center">
                                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                                            <Eye size={18} />
                                        </button>
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

                <div className="p-4 border-t border-gray-100 text-sm text-gray-500">
                    Showing 5 employees
                </div>

            </div>

        </div>
    );
};

export default Payroll;
