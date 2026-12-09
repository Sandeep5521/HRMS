import { Briefcase, Calendar, Clock, UserRound, Users } from 'lucide-react'

const Dashboard = () => {
    return (
        <div>

            {/* Main Dashboard Content */}
            <main className="min-h-screen bg-gray-50 p-5 lg:ml-64 lg:p-8">

                {/* Dashboard Heading */}
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-gray-800">
                        Good Morning, Admin! 👋
                    </h1>
                    <p className="mt-2 text-sm text-gray-500">
                        Here's what's happening with your organization today.
                    </p>
                </div>

                {/* Statistics Cards */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                    {/* Total Employees */}
                    <div className="rounded-xl border bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500">Total Employees</p>
                                <h2 className="mt-2 text-3xl font-bold text-gray-800">248</h2>
                            </div>
                            <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
                                <Users size={25} />
                            </div>
                        </div>
                        <p className="mt-4 text-xs text-green-600">
                            +12% <span className="text-gray-400">from last month</span>
                        </p>
                    </div>

                    {/* Present Today */}
                    <div className="rounded-xl border bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500">Present Today</p>
                                <h2 className="mt-2 text-3xl font-bold text-gray-800">210</h2>
                            </div>
                            <div className="rounded-xl bg-green-100 p-3 text-green-600">
                                <Clock size={25} />
                            </div>
                        </div>
                        <p className="mt-4 text-xs text-green-600">
                            85% <span className="text-gray-400">attendance rate</span>
                        </p>
                    </div>

                    {/* On Leave */}
                    <div className="rounded-xl border bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500">On Leave</p>
                                <h2 className="mt-2 text-3xl font-bold text-gray-800">18</h2>
                            </div>
                            <div className="rounded-xl bg-orange-100 p-3 text-orange-600">
                                <Calendar size={25} />
                            </div>
                        </div>
                        <p className="mt-4 text-xs text-gray-400">
                            Employees on approved leave
                        </p>
                    </div>

                    {/* Total Departments */}
                    <div className="rounded-xl border bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500">Departments</p>
                                <h2 className="mt-2 text-3xl font-bold text-gray-800">12</h2>
                            </div>
                            <div className="rounded-xl bg-purple-100 p-3 text-purple-600">
                                <Briefcase size={25} />
                            </div>
                        </div>
                        <p className="mt-4 text-xs text-gray-400">
                            Across the organization
                        </p>
                    </div>

                </div>

                {/* Middle Section */}
                <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-3">

                    {/* Attendance Overview */}
                    <div className="rounded-xl border bg-white p-6 shadow-sm xl:col-span-2">

                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-lg font-semibold text-gray-800">
                                    Attendance Overview
                                </h2>
                                <p className="mt-1 text-sm text-gray-400">
                                    Today's employee attendance summary
                                </p>
                            </div>
                            <span className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-medium text-blue-600">
                                Today
                            </span>
                        </div>

                        {/* Attendance Progress */}
                        <div className="mt-8 space-y-6">

                            <div>
                                <div className="mb-2 flex justify-between text-sm">
                                    <span className="text-gray-600">Present</span>
                                    <span className="font-semibold text-green-600">210 (85%)</span>
                                </div>
                                <div className="h-3 rounded-full bg-gray-100">
                                    <div className="h-3 w-[85%] rounded-full bg-green-500"></div>
                                </div>
                            </div>

                            <div>
                                <div className="mb-2 flex justify-between text-sm">
                                    <span className="text-gray-600">Absent</span>
                                    <span className="font-semibold text-red-500">20 (8%)</span>
                                </div>
                                <div className="h-3 rounded-full bg-gray-100">
                                    <div className="h-3 w-[8%] rounded-full bg-red-500"></div>
                                </div>
                            </div>

                            <div>
                                <div className="mb-2 flex justify-between text-sm">
                                    <span className="text-gray-600">On Leave</span>
                                    <span className="font-semibold text-orange-500">18 (7%)</span>
                                </div>
                                <div className="h-3 rounded-full bg-gray-100">
                                    <div className="h-3 w-[7%] rounded-full bg-orange-500"></div>
                                </div>
                            </div>

                        </div>

                        <div className="mt-8 grid grid-cols-3 gap-3 border-t pt-5 text-center">
                            <div>
                                <h3 className="text-xl font-bold text-gray-800">248</h3>
                                <p className="mt-1 text-xs text-gray-400">Total Staff</p>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-green-600">210</h3>
                                <p className="mt-1 text-xs text-gray-400">Present</p>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-red-500">20</h3>
                                <p className="mt-1 text-xs text-gray-400">Absent</p>
                            </div>
                        </div>

                    </div>

                    {/* Payroll Summary */}
                    <div className="rounded-xl border bg-white p-6 shadow-sm">

                        <h2 className="text-lg font-semibold text-gray-800">
                            Payroll Summary
                        </h2>
                        <p className="mt-1 text-sm text-gray-400">
                            Monthly payroll overview
                        </p>

                        <div className="mt-7">
                            <p className="text-sm text-gray-500">Total Payroll</p>
                            <h2 className="mt-2 text-3xl font-bold text-gray-800">
                                ₹24,80,000
                            </h2>
                            <p className="mt-2 text-xs text-green-600">
                                For December 2026
                            </p>
                        </div>

                        <div className="mt-7 space-y-4">

                            <div className="flex items-center justify-between border-b pb-3">
                                <span className="text-sm text-gray-500">Processed</span>
                                <span className="font-semibold text-green-600">₹20,00,000</span>
                            </div>

                            <div className="flex items-center justify-between border-b pb-3">
                                <span className="text-sm text-gray-500">Pending</span>
                                <span className="font-semibold text-orange-500">₹4,80,000</span>
                            </div>

                            <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-500">Employees</span>
                                <span className="font-semibold text-gray-800">248</span>
                            </div>

                        </div>

                        <button className="mt-7 w-full rounded-lg bg-blue-600 py-3 text-sm font-medium text-white hover:bg-blue-700">
                            View Payroll Details
                        </button>

                    </div>

                </div>

                {/* Bottom Section */}
                <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-2">

                    {/* Recent Employees */}
                    <div className="rounded-xl border bg-white p-6 shadow-sm">

                        <div className="mb-5 flex items-center justify-between">
                            <div>
                                <h2 className="text-lg font-semibold text-gray-800">
                                    Recent Employees
                                </h2>
                                <p className="mt-1 text-sm text-gray-400">
                                    Recently joined employees
                                </p>
                            </div>

                            <button className="text-sm font-medium text-blue-600 hover:underline">
                                View All
                            </button>
                        </div>

                        <div className="space-y-5">

                            {[
                                { name: "Rahul Sharma", role: "Software Developer", date: "05 Dec 2026", color: "bg-blue-100 text-blue-600" },
                                { name: "Priya Verma", role: "HR Executive", date: "03 Dec 2026", color: "bg-pink-100 text-pink-600" },
                                { name: "Amit Kumar", role: "UI/UX Designer", date: "01 Dec 2026", color: "bg-purple-100 text-purple-600" },
                                { name: "Neha Singh", role: "Accountant", date: "28 Nov 2026", color: "bg-orange-100 text-orange-600" },
                            ].map((employee) => (
                                <div key={employee.name} className="flex items-center justify-between gap-3">

                                    <div className="flex min-w-0 items-center gap-3">
                                        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${employee.color}`}>
                                            <UserRound size={21} />
                                        </div>

                                        <div className="min-w-0">
                                            <h3 className="truncate text-sm font-semibold text-gray-800">
                                                {employee.name}
                                            </h3>
                                            <p className="truncate text-xs text-gray-400">
                                                {employee.role}
                                            </p>
                                        </div>
                                    </div>

                                    <span className="shrink-0 text-xs text-gray-400">
                                        {employee.date}
                                    </span>

                                </div>
                            ))}

                        </div>

                    </div>

                    {/* Upcoming Events */}
                    <div className="rounded-xl border bg-white p-6 shadow-sm">

                        <h2 className="text-lg font-semibold text-gray-800">
                            Upcoming Events
                        </h2>
                        <p className="mt-1 text-sm text-gray-400">
                            Important events and activities
                        </p>

                        <div className="mt-6 space-y-5">

                            <div className="flex items-center gap-4">
                                <div className="rounded-lg bg-blue-50 px-4 py-3 text-center">
                                    <h3 className="text-lg font-bold text-blue-600">10</h3>
                                    <p className="text-xs text-blue-500">DEC</p>
                                </div>
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-800">
                                        Monthly HR Meeting
                                    </h3>
                                    <p className="mt-1 text-xs text-gray-400">
                                        10:00 AM - Conference Room
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="rounded-lg bg-green-50 px-4 py-3 text-center">
                                    <h3 className="text-lg font-bold text-green-600">15</h3>
                                    <p className="text-xs text-green-500">DEC</p>
                                </div>
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-800">
                                        Employee Training
                                    </h3>
                                    <p className="mt-1 text-xs text-gray-400">
                                        11:30 AM - Training Hall
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="rounded-lg bg-purple-50 px-4 py-3 text-center">
                                    <h3 className="text-lg font-bold text-purple-600">20</h3>
                                    <p className="text-xs text-purple-500">DEC</p>
                                </div>
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-800">
                                        Payroll Processing
                                    </h3>
                                    <p className="mt-1 text-xs text-gray-400">
                                        Monthly Salary Processing
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="rounded-lg bg-orange-50 px-4 py-3 text-center">
                                    <h3 className="text-lg font-bold text-orange-600">25</h3>
                                    <p className="text-xs text-orange-500">DEC</p>
                                </div>
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-800">
                                        Christmas Holiday
                                    </h3>
                                    <p className="mt-1 text-xs text-gray-400">
                                        Organization Holiday
                                    </p>
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </main>

        </div>
    )
}

export default Dashboard
