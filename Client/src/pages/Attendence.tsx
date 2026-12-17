
import {
    CalendarDays,
    Users,
    UserCheck,
    UserX,
    Clock,
    Search,
    Download,
    Eye,
    CalendarCheck
} from "lucide-react";

const Attendance = () => {

    // Dummy attendance summary
    const summaryCards = [
        {
            title: "Total Employees",
            count: "120",
            subtitle: "Registered employees",
            icon: Users,
            color: "bg-blue-100 text-blue-600"
        },
        {
            title: "Present Today",
            count: "98",
            subtitle: "Employees present",
            icon: UserCheck,
            color: "bg-green-100 text-green-600"
        },
        {
            title: "Absent Today",
            count: "12",
            subtitle: "Employees absent",
            icon: UserX,
            color: "bg-red-100 text-red-600"
        },
        {
            title: "Late Arrivals",
            count: "10",
            subtitle: "Employees arrived late",
            icon: Clock,
            color: "bg-orange-100 text-orange-600"
        }
    ];

    // Dummy attendance records
    const attendanceData = [
        {
            id: "EMP001",
            name: "John Doe",
            department: "Development",
            checkIn: "09:00 AM",
            checkOut: "06:00 PM",
            workingHours: "9h 00m",
            status: "Present"
        },
        {
            id: "EMP002",
            name: "Sarah Wilson",
            department: "Human Resources",
            checkIn: "09:15 AM",
            checkOut: "06:00 PM",
            workingHours: "8h 45m",
            status: "Late"
        },
        {
            id: "EMP003",
            name: "Michael Smith",
            department: "Finance",
            checkIn: "--",
            checkOut: "--",
            workingHours: "--",
            status: "Absent"
        },
        {
            id: "EMP004",
            name: "Emily Johnson",
            department: "Design",
            checkIn: "08:55 AM",
            checkOut: "06:10 PM",
            workingHours: "9h 15m",
            status: "Present"
        },
        {
            id: "EMP005",
            name: "David Brown",
            department: "Marketing",
            checkIn: "09:05 AM",
            checkOut: "--",
            workingHours: "In Progress",
            status: "Present"
        },
        {
            id: "EMP006",
            name: "Olivia Martin",
            department: "Development",
            checkIn: "09:30 AM",
            checkOut: "06:00 PM",
            workingHours: "8h 30m",
            status: "Late"
        },
        {
            id: "EMP007",
            name: "James Wilson",
            department: "Operations",
            checkIn: "--",
            checkOut: "--",
            workingHours: "--",
            status: "Leave"
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:ml-64">

            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">

                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        Attendance Management
                    </h1>

                    <p className="text-sm text-gray-500 mt-1">
                        Track and manage employee attendance records.
                    </p>
                </div>

                <button className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-lg hover:bg-blue-700 transition cursor-pointer">
                    <Download size={18} />
                    Export Report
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

                            <div className="flex items-center justify-between">

                                <div>
                                    <p className="text-sm text-gray-500">
                                        {card.title}
                                    </p>

                                    <h2 className="text-2xl font-bold text-gray-800 mt-2">
                                        {card.count}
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

            {/* Attendance Overview */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 mb-6">

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

                    <div>
                        <h2 className="text-lg font-semibold text-gray-800">
                            Attendance Overview
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                            Employee attendance summary for the selected date.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600">
                        <CalendarDays size={18} />
                        17 December 2026
                    </div>

                </div>

                {/* Attendance Statistics */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">

                    <div className="bg-green-50 rounded-lg p-4">
                        <div className="flex items-center gap-2 text-green-600">
                            <CalendarCheck size={18} />
                            <p className="text-sm">Attendance Rate</p>
                        </div>

                        <h3 className="text-2xl font-bold text-green-700 mt-2">
                            81.6%
                        </h3>
                    </div>

                    <div className="bg-orange-50 rounded-lg p-4">
                        <div className="flex items-center gap-2 text-orange-600">
                            <Clock size={18} />
                            <p className="text-sm">Late Arrivals</p>
                        </div>

                        <h3 className="text-2xl font-bold text-orange-700 mt-2">
                            10 Employees
                        </h3>
                    </div>

                    <div className="bg-blue-50 rounded-lg p-4">
                        <div className="flex items-center gap-2 text-blue-600">
                            <UserCheck size={18} />
                            <p className="text-sm">On-Time Employees</p>
                        </div>

                        <h3 className="text-2xl font-bold text-blue-700 mt-2">
                            88 Employees
                        </h3>
                    </div>

                </div>

            </div>

            {/* Employee Attendance Table */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm">

                {/* Table Header */}
                <div className="p-5 border-b border-gray-100">

                    <h2 className="text-lg font-semibold text-gray-800">
                        Employee Attendance
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                        Daily attendance records of employees.
                    </p>

                    {/* Search and Filters */}
                    <div className="flex flex-col sm:flex-row gap-3 mt-5">

                        <div className="relative flex-1">

                            <Search
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="text"
                                placeholder="Search employee..."
                                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-blue-500"
                            />

                        </div>

                        <div className="border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-600">
                            All Departments
                        </div>

                        <div className="border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-gray-600">
                            All Status
                        </div>

                    </div>

                </div>

                {/* Attendance Table */}
                <div className="overflow-x-auto">

                    <table className="w-full text-sm text-left">

                        <thead className="bg-gray-50 text-gray-600">
                            <tr>
                                <th className="px-5 py-4">Employee</th>
                                <th className="px-5 py-4">Department</th>
                                <th className="px-5 py-4">Check In</th>
                                <th className="px-5 py-4">Check Out</th>
                                <th className="px-5 py-4">Working Hours</th>
                                <th className="px-5 py-4">Status</th>
                                <th className="px-5 py-4 text-center">Action</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">

                            {attendanceData.map((employee) => (

                                <tr
                                    key={employee.id}
                                    className="hover:bg-gray-50 transition"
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

                                    <td className="px-5 py-4 text-gray-700 whitespace-nowrap">
                                        {employee.checkIn}
                                    </td>

                                    <td className="px-5 py-4 text-gray-700 whitespace-nowrap">
                                        {employee.checkOut}
                                    </td>

                                    <td className="px-5 py-4 text-gray-700 whitespace-nowrap">
                                        {employee.workingHours}
                                    </td>

                                    <td className="px-5 py-4">

                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                            employee.status === "Present"
                                                ? "bg-green-100 text-green-700"
                                                : employee.status === "Absent"
                                                ? "bg-red-100 text-red-700"
                                                : employee.status === "Late"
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

                {/* Table Footer */}
                <div className="p-4 border-t border-gray-100 text-sm text-gray-500">
                    Showing 7 employees
                </div>

            </div>

        </div>
    );
};

export default Attendance;
