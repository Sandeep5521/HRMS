import { useContext, useState, useEffect } from "react";
import {
    Search,
    Plus,
    Users,
    UserCheck,
    UserX,
    MoreVertical,
    Mail,
    CalendarDays
} from "lucide-react";
import { NotificationContext, PageChangeContext } from "../App";
import type { IDepartment } from "./EmployeeForm";

interface IEmployeeData {
    id: number;
    profilePictureUrl: string;
    employeeCode: string;
    firstName: string;
    middleName: string;
    lastName: string;
    email: string;
    designation: string;
    department: string;
    joiningDate: string;
    status: "Active" | "Inactive";
}

// const employeeData: IEmployeeData[] = [
//     {
//         id: 1,
//         employeeId: "EMP001",
//         name: "Rahul Sharma",
//         email: "rahul@company.com",
//         designation: "Software Developer",
//         department: "IT",
//         joiningDate: "12 Jan 2023",
//         status: "Active"
//     },
//     {
//         id: 2,
//         employeeId: "EMP002",
//         name: "Priya Verma",
//         email: "priya@company.com",
//         designation: "HR Manager",
//         department: "HR",
//         joiningDate: "05 Mar 2022",
//         status: "Active"
//     },
//     {
//         id: 3,
//         employeeId: "EMP003",
//         name: "Amit Kumar",
//         email: "amit@company.com",
//         designation: "Accountant",
//         department: "Finance",
//         joiningDate: "20 Jun 2023",
//         status: "Active"
//     },
//     {
//         id: 4,
//         employeeId: "EMP004",
//         name: "Sneha Patel",
//         email: "sneha@company.com",
//         designation: "UI/UX Designer",
//         department: "IT",
//         joiningDate: "15 Aug 2021",
//         status: "Inactive"
//     },
//     {
//         id: 5,
//         employeeId: "EMP005",
//         name: "Vikash Singh",
//         email: "vikash@company.com",
//         designation: "Recruiter",
//         department: "HR",
//         joiningDate: "10 Feb 2024",
//         status: "Active"
//     }
// ];

const EmployeeList = () => {

    const [searchText, setSearchText] = useState("");
    const [department, setDepartment] = useState("All");
    const [departmentList, setDepartmentList] = useState<IDepartment[]>([]);
    const [activeEmployeeCount, setActiveEmployeeCount] = useState<number>(0);
    const [inactiveEmployeeCount, setInactiveEmployeeCount] = useState<number>(0);
    const [totalEmployeeCount, setTotalEmployeeCount] = useState<number>(0);
    const [employeeData, setEmployeeData] = useState<IEmployeeData[]>([]);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [pageNoList, setPageNoList] = useState<number[]>([]);
    const ChangePage = useContext(PageChangeContext);
    const ShowNotification = useContext(NotificationContext);

    const fetchDepartments = async () => {
        try {
            const response = await fetch("https://localhost:7074/dept");
            const data = await response.json();
            setDepartmentList(data);
        } catch (error: unknown) {
            console.error("Error fetching departments:", (error as Error).message);
        }
    };

    const fetchEmployeeDataActiveFilter = async () => {
        try {
            const response = await fetch("https://localhost:7074/employee/filter?col=Status&opr=eq&val=Active");
            const data = await response.json();
            // Assuming the API returns an array of employees
            console.log("Filtered employee data:", data);
            console.log("Filtered employee data length:", data.length);
            setActiveEmployeeCount(data.length);
        } catch (error: unknown) {
            console.error("Error fetching Active employee data:", (error as Error).message);
        }
    };

    const fetchEmployeeDataInactiveFilter = async () => {
        try {
            const response = await fetch("https://localhost:7074/employee/filter?col=Status&opr=eq&val=Inactive");
            const data = await response.json();
            // Assuming the API returns an array of employees
            console.log("Filtered employee data:", data);
            console.log("Filtered employee data length:", data.length);
            setInactiveEmployeeCount(data.length);
        } catch (error: unknown) {
            console.error("Error fetching Inactive employee data:", (error as Error).message);
        }
    };

    const fetchTotalEmployeeData = async () => {
        try {
            const response = await fetch("https://localhost:7074/employee");
            const data = await response.json();
            // Assuming the API returns an array of employees
            console.log("Filtered employee data:", data);
            console.log("Filtered employee data length:", data.length);
            setTotalEmployeeCount(data.length);
            setPageNoList(Array.from({ length: Math.ceil(data.length / 5) > 5 ? 5 : Math.ceil(data.length / 5) }, (_, i) => i + 1));
        } catch (error: unknown) {
            console.error("Error fetching Total employee data:", (error as Error).message);
        }
    };

    const fetchEmployeeData = async () => {
        try {
            const response = await fetch(`https://localhost:7074/employee/page?pageNo=${currentPage}&limit=5`);
            const data = await response.json();
            // Assuming the API returns an array of employees
            console.log("Page wise employee data:", data);
            setEmployeeData(data);
        } catch (error: unknown) {
            console.error("Error fetching Page wise employee data:", (error as Error).message);
        }
    };

    useEffect(() => {
        fetchDepartments();
        fetchEmployeeDataActiveFilter();
        fetchEmployeeDataInactiveFilter();
        fetchTotalEmployeeData();
    }, []);

    useEffect(() => {
        fetchEmployeeData();
    }, [currentPage]);

    // const filteredEmployees = employeeData.filter((employee) => {

    //     const matchesSearch =
    //         employee.name.toLowerCase().includes(searchText.toLowerCase()) ||
    //         employee.employeeId.toLowerCase().includes(searchText.toLowerCase()) ||
    //         employee.email.toLowerCase().includes(searchText.toLowerCase());

    //     const matchesDepartment =
    //         department === "All" || employee.department === department;

    //     return matchesSearch && matchesDepartment;
    // });

    // const activeEmployees = employeeData.filter(
    //     employee => employee.status === "Active"
    // ).length;

    // const inactiveEmployees = employeeData.filter(
    //     employee => employee.status === "Inactive"
    // ).length;

    return (
        <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:ml-64">

            {/* Page Header */}
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        Employee Management
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Manage and monitor all your employees.
                    </p>
                </div>

                <button
                    onClick={() => {
                        ChangePage("employeeForm");
                        ShowNotification({ show: false, message: "", type: "success" });
                    }}
                    className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-medium text-white shadow-sm transition hover:bg-blue-700 cursor-pointer"
                >
                    <Plus size={20} />
                    Add Employee
                </button>

            </div>

            {/* Summary Cards */}
            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

                <div className="rounded-xl bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">
                                Total Employees
                            </p>
                            <h2 className="mt-2 text-3xl font-bold text-gray-800">
                                {totalEmployeeCount}
                            </h2>
                        </div>

                        <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
                            <Users size={25} />
                        </div>
                    </div>
                </div>

                <div className="rounded-xl bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">
                                Active Employees
                            </p>
                            <h2 className="mt-2 text-3xl font-bold text-green-600">
                                {activeEmployeeCount}
                            </h2>
                        </div>

                        <div className="rounded-lg bg-green-100 p-3 text-green-600">
                            <UserCheck size={25} />
                        </div>
                    </div>
                </div>

                <div className="rounded-xl bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">
                                Inactive Employees
                            </p>
                            <h2 className="mt-2 text-3xl font-bold text-red-600">
                                {inactiveEmployeeCount}
                            </h2>
                        </div>

                        <div className="rounded-lg bg-red-100 p-3 text-red-600">
                            <UserX size={25} />
                        </div>
                    </div>
                </div>

            </div>

            {/* Employee List */}
            <div className="rounded-xl bg-white p-4 shadow-sm sm:p-6">

                <div className="mb-5">
                    <h2 className="text-lg font-semibold text-gray-800">
                        Employee List
                    </h2>

                    <p className="text-sm text-gray-500">
                        View and manage your employee records.
                    </p>
                </div>

                {/* Search and Filter */}
                <div className="mb-5 flex flex-col gap-3 sm:flex-row">

                    <div className="relative flex-1">
                        <Search
                            size={19}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                            type="text"
                            placeholder="Search by name, ID or email..."
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 cursor-pointer"
                        />
                    </div>

                    <select
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 cursor-pointer"
                    >
                        <option value="All" className="cursor-pointer">
                            All Departments
                        </option>
                        {departmentList.map((dept) => (
                            <option key={dept.id} value={dept.id} className="cursor-pointer">
                                {dept.name}
                            </option>
                        ))}
                        {/* <option value="IT">IT</option>
                        <option value="HR">HR</option>
                        <option value="Finance">Finance</option> */}
                    </select>

                </div>

                {/* Employee Table */}
                <div className="overflow-x-auto">

                    <table className="w-full min-w-212.5 text-left">

                        <thead>
                            <tr className="border-b bg-gray-50 text-xs uppercase text-gray-500">
                                <th className="px-4 py-4">Employee</th>
                                <th className="px-4 py-4">Employee ID</th>
                                <th className="px-4 py-4">Department</th>
                                <th className="px-4 py-4">Designation</th>
                                <th className="px-4 py-4">Joining Date</th>
                                <th className="px-4 py-4">Status</th>
                                <th className="px-4 py-4">Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {employeeData.length > 0 ? (

                                employeeData.map((employee) => (

                                    <tr
                                        key={employee.id}
                                        className="border-b border-gray-100 transition hover:bg-gray-50"
                                    >

                                        {/* Employee Details */}
                                        <td className="px-4 py-4">
                                            <div className="flex items-center gap-3">

                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-600">
                                                    {employee.profilePictureUrl ? (
                                                        <img
                                                            src={employee.profilePictureUrl}
                                                            alt={employee.firstName +" "+ employee.lastName}
                                                            className="h-full w-full rounded-full object-cover"
                                                        />
                                                    ) : (
                                                        employee.firstName.charAt(0).toUpperCase() + employee.lastName.charAt(0).toUpperCase()
                                                    )}
                                                </div>

                                                <div>
                                                    <p className="font-medium text-gray-800">
                                                        {employee.firstName} {employee.middleName ? `${employee.middleName} ` : ''}{employee.lastName}
                                                    </p>

                                                    <p className="flex items-center gap-1 text-xs text-gray-500">
                                                        <Mail size={12} />
                                                        {employee.email}
                                                    </p>
                                                </div>

                                            </div>
                                        </td>

                                        <td className="px-4 py-4 text-sm text-gray-600">
                                            {employee.employeeCode}
                                        </td>

                                        <td className="px-4 py-4 text-sm text-gray-600">
                                            {employee.department}
                                        </td>

                                        <td className="px-4 py-4 text-sm text-gray-600">
                                            {employee.designation}
                                        </td>

                                        <td className="px-4 py-4 text-sm text-gray-600">
                                            <div className="flex items-center gap-2">
                                                <CalendarDays size={15} />
                                                {employee.joiningDate}
                                            </div>
                                        </td>

                                        <td className="px-4 py-4">
                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-semibold ${employee.status === "Active"
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-red-100 text-red-700"
                                                    }`}
                                            >
                                                {employee.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-4">
                                            <div className="relative inline-flex items-center justify-center
        w-9 h-9 rounded-lg hover:bg-gray-100 transition">

                                                <MoreVertical size={20} className="text-gray-500" />

                                                <select
                                                    defaultValue=""
                                                    onChange={(e) => {
                                                        const action = e.target.value;

                                                        if (action === "edit") {
                                                            // Edit employee
                                                        } else if (action === "delete") {
                                                            // Delete employee
                                                        }

                                                        e.target.value = "";
                                                    }}
                                                    className="absolute text-sm inset-0 w-full h-full opacity-0
            cursor-pointer"
                                                    title="Employee actions"
                                                >
                                                    <option value="" disabled>Actions</option>
                                                    <option value="edit">Edit</option>
                                                    <option value="delete">Delete</option>
                                                </select>
                                            </div>
                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td
                                        colSpan={7}
                                        className="py-10 text-center text-sm text-gray-500"
                                    >
                                        No employees found.
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

                {/* Footer */}
                <div className="mt-4 border-t pt-4 flex flex-col lg:flex-row
    items-center justify-between gap-4 text-sm text-gray-500">

                    {/* Employee Count */}
                    <span className="text-center lg:text-left">
                        Showing <span className="font-medium text-gray-700">
                            {employeeData.length}
                        </span> of <span className="font-medium text-gray-700">
                            {totalEmployeeCount}
                        </span> employees
                    </span>

                    {/* Pagination */}
                    <div className="flex flex-wrap items-center justify-center gap-2">

                        {/* Previous */}
                        <button
                            type="button"
                            disabled={currentPage === 1}
                            className="px-2 sm:px-3 py-2 border rounded-lg
            text-gray-600 hover:bg-blue-50 hover:text-blue-600
            transition cursor-pointer disabled:opacity-40
            disabled:cursor-not-allowed text-xs sm:text-sm"
                            onClick={() => {
                                if (currentPage === pageNoList[0] && currentPage > 1) {
                                    setPageNoList(prev => {
                                        const prevPage = currentPage - 1;
                                        return [prevPage, ...prev.slice(0, prev.length - 1)];
                                    });
                                }
                                setCurrentPage(prev => prev - 1);
                            }}
                        >
                            ← Previous
                        </button>

                        {/* Desktop Page Numbers */}
                        <div className="hidden sm:flex items-center gap-2">
                            {pageNoList.map((pageNo) => (
                                <button
                                    key={pageNo}
                                    type="button"
                                    className={`w-9 h-9 rounded-lg ${currentPage === pageNo
                                        ? 'bg-blue-600 text-white'
                                        : 'border hover:bg-blue-50 hover:text-blue-600'
                                        } transition cursor-pointer`}
                                    onClick={() => setCurrentPage(pageNo)}
                                >
                                    {pageNo}
                                </button>
                            ))}
                        </div>

                        {/* Mobile Current Page */}
                        <span className="sm:hidden px-3 py-2 rounded-lg
            bg-blue-50 text-blue-600 font-medium">
                            {currentPage} / {Math.ceil(totalEmployeeCount / 5)}
                        </span>

                        {/* Next */}
                        <button
                            type="button"
                            disabled={currentPage === Math.ceil(totalEmployeeCount / 5)}
                            className="px-2 sm:px-3 py-2 border rounded-lg
            text-gray-600 hover:bg-blue-50 hover:text-blue-600
            transition cursor-pointer disabled:opacity-40
            disabled:cursor-not-allowed text-xs sm:text-sm selection:bg-transparent"
                            onClick={() => {
                                if (currentPage === pageNoList[pageNoList.length - 1] && currentPage < Math.ceil(totalEmployeeCount / 5)) {
                                    setPageNoList(prev => {
                                        const nextPage = currentPage + 1;
                                        return [...prev.slice(1), nextPage];
                                    });
                                }
                                setCurrentPage(prev => prev + 1);
                            }}
                        >
                            Next →
                        </button>

                    </div>
                </div>

            </div>

        </div>
    );
};

export default EmployeeList;
