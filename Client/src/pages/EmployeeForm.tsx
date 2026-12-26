import { useRef, useState,useContext } from "react";
import {
    UserRound,
    Mail,
    Briefcase,
    Building2,
    Camera,
    ArrowLeft,
    Save,
    X
} from "lucide-react";
import { PageChangeContext,NotificationContext } from "../App";

const EmployeeForm = () => {

    const [profileImage, setProfileImage] = useState<string | null>(null);
    const ProfileImageClick = useRef<HTMLInputElement>(null);
    const ChangePage = useContext(PageChangeContext);
    const ShowNotification = useContext(NotificationContext);

    const HandleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];

        if (file) {
            setProfileImage(URL.createObjectURL(file));
        }
    };

    const HandleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // UI only - API integration will be added later
        alert("Employee form submitted successfully!");
    };

    return (
        <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:ml-64">

            {/* Page Header */}
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                <div>
                    <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
                        <span>Employee</span>
                        <span>/</span>
                        <span className="text-blue-600">Add Employee</span>
                    </div>

                    <h1 className="text-2xl font-bold text-gray-800">
                        Add New Employee
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Enter employee details to create a new employee record.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => {
                        ChangePage("employeeList");
                        ShowNotification({ show: false, message: "", type: "success" });
                    }}
                    className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 cursor-pointer"
                >
                    <ArrowLeft size={18} />
                    Back to Employees
                </button>

            </div>

            <form onSubmit={HandleSubmit}>

                {/* Profile Picture */}
                <div className="mb-6 rounded-xl bg-white p-6 shadow-sm">

                    <div className="flex flex-col items-center gap-5 sm:flex-row">

                        <div className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full bg-blue-50 cursor-pointer" onClick={() => ProfileImageClick.current?.click()}>

                            {profileImage ? (
                                <img
                                    src={profileImage}
                                    alt="Employee Profile"
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <UserRound size={45} className="text-blue-500" />
                            )}

                            <label className="absolute bottom-0 right-0 cursor-pointer rounded-full bg-blue-600 p-2 text-white hover:bg-blue-700">
                                <Camera size={15} />

                                <input
                                    ref={ProfileImageClick}
                                    type="file"
                                    accept="image/*"
                                    onChange={HandleImageChange}
                                    className="hidden"
                                />
                            </label>

                        </div>

                        <div>
                            <h2 className="font-semibold text-gray-800">
                                Profile Picture
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                Upload an employee profile picture.
                            </p>

                            <p className="mt-1 text-xs text-gray-400">
                                JPG, PNG or JPEG recommended.
                            </p>
                        </div>

                    </div>

                </div>

                {/* Personal Information */}
                <div className="mb-6 rounded-xl bg-white p-6 shadow-sm">

                    <div className="mb-6 flex items-center gap-3 border-b pb-4">
                        <div className="rounded-lg bg-blue-100 p-2 text-blue-600">
                            <UserRound size={21} />
                        </div>

                        <div>
                            <h2 className="font-semibold text-gray-800">
                                Personal Information
                            </h2>

                            <p className="text-xs text-gray-500">
                                Basic details about the employee.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                First Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                placeholder="Enter first name"
                                required
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Middle Name
                            </label>
                            <input
                                type="text"
                                placeholder="Enter middle name"
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Last Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                placeholder="Enter last name"
                                required
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Date of Birth <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="date"
                                required
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Gender <span className="text-red-500">*</span>
                            </label>
                            <select
                                required
                                defaultValue=""
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 cursor-pointer"
                            >
                                <option value="" disabled>Select Gender</option>
                                <option>Male</option>
                                <option>Female</option>
                                <option>Other</option>
                                <option>Prefer not to say</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Marital Status
                            </label>
                            <select
                                defaultValue=""
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 cursor-pointer"
                            >
                                <option value="" disabled>Select Status</option>
                                <option>Single</option>
                                <option>Married</option>
                                <option>Other</option>
                            </select>
                        </div>

                    </div>

                </div>

                {/* Contact Information */}
                <div className="mb-6 rounded-xl bg-white p-6 shadow-sm">

                    <div className="mb-6 flex items-center gap-3 border-b pb-4">
                        <div className="rounded-lg bg-green-100 p-2 text-green-600">
                            <Mail size={21} />
                        </div>

                        <div>
                            <h2 className="font-semibold text-gray-800">
                                Contact Information
                            </h2>

                            <p className="text-xs text-gray-500">
                                Employee contact and address details.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Email Address <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="email"
                                placeholder="employee@company.com"
                                required
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Phone Number <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="tel"
                                placeholder="Enter phone number"
                                required
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Alternate Phone
                            </label>
                            <input
                                type="tel"
                                placeholder="Enter alternate number"
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                            />
                        </div>

                        <div className="md:col-span-2 xl:col-span-3">
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Address <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                rows={3}
                                placeholder="Enter complete address"
                                required
                                className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                            />
                        </div>

                    </div>

                </div>

                {/* Employment Information */}
                <div className="mb-6 rounded-xl bg-white p-6 shadow-sm">

                    <div className="mb-6 flex items-center gap-3 border-b pb-4">
                        <div className="rounded-lg bg-purple-100 p-2 text-purple-600">
                            <Briefcase size={21} />
                        </div>

                        <div>
                            <h2 className="font-semibold text-gray-800">
                                Employment Information
                            </h2>

                            <p className="text-xs text-gray-500">
                                Employee job and organizational details.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Employee ID <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                placeholder="EMP001"
                                disabled
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 bg-gray-100 cursor-not-allowed"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Department <span className="text-red-500">*</span>
                            </label>
                            <select
                                required
                                defaultValue=""
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 cursor-pointer"
                            >
                                <option value="" disabled>Select Department</option>
                                <option>IT</option>
                                <option>HR</option>
                                <option>Finance</option>
                                <option>Marketing</option>
                                <option>Sales</option>
                                <option>Operations</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Designation <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                placeholder="Enter designation"
                                required
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Employment Type <span className="text-red-500">*</span>
                            </label>
                            <select
                                required
                                defaultValue=""
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 cursor-pointer"
                            >
                                <option value="" disabled>Select Type</option>
                                <option>Full Time</option>
                                <option>Part Time</option>
                                <option>Contract</option>
                                <option>Internship</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Joining Date <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="date"
                                defaultValue={new Date().toISOString().split("T")[0]}
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 cursor-text"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Reporting Manager <span className="text-red-500">*</span>
                            </label>
                            <select
                                defaultValue=""
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 cursor-pointer"
                            >
                                <option value="" disabled>Select Manager</option>
                                <option>Rahul Sharma</option>
                                <option>Priya Verma</option>
                                <option>Amit Kumar</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Work Location <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                placeholder="Enter work location"
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Employment Status <span className="text-red-500">*</span>
                            </label>
                            <select
                                defaultValue="Active"
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 cursor-pointer"
                            >
                                <option>Active</option>
                                <option>Inactive</option>
                                <option>On Leave</option>
                            </select>
                        </div>

                    </div>

                </div>

                {/* Salary Information */}
                <div className="mb-6 rounded-xl bg-white p-6 shadow-sm">

                    <div className="mb-6 flex items-center gap-3 border-b pb-4">
                        <div className="rounded-lg bg-orange-100 p-2 text-orange-600">
                            <Building2 size={21} />
                        </div>

                        <div>
                            <h2 className="font-semibold text-gray-800">
                                Salary Information
                            </h2>

                            <p className="text-xs text-gray-500">
                                Basic employee compensation details.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Annual CTC
                            </label>
                            <input
                                type="number"
                                placeholder="Enter annual CTC"
                                min="0"
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Basic Salary
                            </label>
                            <input
                                type="number"
                                placeholder="Enter basic salary"
                                min="0"
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Payment Type
                            </label>
                            <select
                                defaultValue="Monthly"
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 cursor-pointer"
                            >
                                <option>Monthly</option>
                                <option>Weekly</option>
                                <option>Hourly</option>
                            </select>
                        </div>

                    </div>

                </div>

                {/* Form Actions */}
                <div className="mb-8 flex flex-col-reverse justify-end gap-3 sm:flex-row">

                    <button
                        type="button"
                        onClick={() => {
                            ChangePage("employeeList");
                            ShowNotification({ show: false, message: "", type: "success" });
                        }}
                        className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3 font-medium text-gray-700 transition hover:bg-gray-50 cursor-pointer"
                    >
                        <X size={18} />
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-medium text-white shadow-sm transition hover:bg-blue-700 cursor-pointer"
                    >
                        <Save size={18} />
                        Save Employee
                    </button>

                </div>

            </form>

        </div>
    );
};

export default EmployeeForm;
