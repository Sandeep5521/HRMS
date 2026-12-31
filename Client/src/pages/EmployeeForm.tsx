import { useRef, useState,useContext,useEffect } from "react";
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

interface IEmployee {
    profileImage: string | null;
    employeeCode: string;
    firstName: string;
    middleName: string;
    lastName: string;
    dateOfBirth: string;
    gender: string;
    maritalStatus: string;
    email: string;
    phoneNumber: string;
    alternatePhone: string;
    address: string;
    department: string;
    designation: string;
    employmentType: string;
    joiningDate: string;
    reportingManager: string;
    workLocation: string;
    employmentStatus: string;
    annualCTC: number;
    basicSalary: number;
    paymentType: string;
}

interface IDepartment {
    id: number;
    name: string;
}


interface IDesignation {
    id: number;
    title: string;
}

interface IReportingManager {
    employeeCode: string;
    firstName: string;
    middleName: string;
    lastName: string;
}

const EmployeeForm = () => {

    const ProfileImageClick = useRef<HTMLInputElement>(null);
    const [employee, setEmployee] = useState<IEmployee>({
        profileImage: null,
        employeeCode: "",
        firstName: "",
        middleName: "",
        lastName: "",
        dateOfBirth: "",
        gender: "",
        maritalStatus: "",
        email: "",
        phoneNumber: "",
        alternatePhone: "",
        address: "",
        department: "",
        designation: "",
        employmentType: "",
        joiningDate: new Date().toISOString().split("T")[0],
        reportingManager: "",
        workLocation: "",
        employmentStatus: "Active",
        annualCTC: 0,
        basicSalary: 0,
        paymentType: "Monthly"
    });
    const [departments, setDepartments] = useState<IDepartment[]>([]);
    const [designations, setDesignations] = useState<IDesignation[]>([]);
    const [reportingManagers, setReportingManagers] = useState<IReportingManager[]>([]);
    const ChangePage = useContext(PageChangeContext);
    const ShowNotification = useContext(NotificationContext);

    const HandleEmployeeCode = async ()=>{
        try{
            const response = await fetch("https://localhost:7074/employee/code");
            const data = await response.json();
            console.log(data);
            const employeeCode = data;
            console.log(typeof employeeCode,"type of employeeCode");
            setEmployee(prev => (
                { 
                    ...prev, 
                    employeeCode: String(employeeCode) 
                })
            );
        }
        catch{
            ShowNotification({ show: true, message: "Error generating employee code.", type: "error" });
        }
    }

    const HandleDepartmentLoad = async ()=>{
        try{
            const response = await fetch("https://localhost:7074/dept");
            const data = await response.json();
            console.log(data);
            setDepartments(data);
            console.log("Departments loaded successfully.",departments);
        }
        catch{
            ShowNotification({ show: true, message: "Error loading departments.", type: "error" });
        }
    }

    const HandleDesignationLoad = async ()=>{
        try{
            const response = await fetch("https://localhost:7074/designation");
            const data = await response.json();
            console.log(data);
            setDesignations(data);
            console.log("Designations loaded successfully.",designations);
        }
        catch{
            ShowNotification({ show: true, message: "Error loading designations.", type: "error" });
        }
    }

    const HandleReportingManagerLoad = async ()=>{
        try{
            const response = await fetch("https://localhost:7074/employee");
            const data = await response.json();
            console.log(data);
            setReportingManagers(data);
            console.log("Reporting managers loaded successfully.",reportingManagers);
        }
        catch{
            ShowNotification({ show: true, message: "Error loading reporting managers.", type: "error" });
        }
    }

    useEffect(()=>{
        HandleEmployeeCode();
        HandleDepartmentLoad();
        HandleDesignationLoad();
        HandleReportingManagerLoad();
    },[])

    const HandleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];

        if (file) {
            setEmployee(prev => ({ ...prev, profileImage: URL.createObjectURL(file) }));
        }
    };

    const HandleSubmit = async(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try{
            if(e.currentTarget.checkValidity() === false){
                //e.currentTarget.reportValidity();
                return;
            }
            const payload = {
                    ProfilePictureUrl: employee.profileImage,
                    FirstName: employee.firstName,
                    LastName: employee.lastName,
                    ReportingManagerID: employee.reportingManager ? employee.reportingManager: null,
                    JoiningDate: new Date(employee.joiningDate),
                    BasicSalary: Number(employee.basicSalary),
                    DepartmentId: Number(employee.department),
                    DesignationId: Number(employee.designation),
                    Email: employee.email,
                    EmployeeCode: employee.employeeCode,
                    Status: employee.employmentStatus,
                    Address: employee.address,
                    AlternatePhone: employee.alternatePhone,
                    AnnualCTC: Number(employee.annualCTC),
                    DateOfBirth: new Date(employee.dateOfBirth),
                    EmploymentType: employee.employmentType,
                    Gender: employee.gender,
                    MaritalStatus: employee.maritalStatus,
                    MiddleName: employee.middleName,
                    PaymentType: employee.paymentType,
                    PhoneNumber: employee.phoneNumber,
                    WorkLocation: employee.workLocation
                };
            console.log("Submitting Employee Data:", payload);
            const response = await fetch("https://localhost:7074/employee", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error("Employee creation failed.");
            }
            console.log(data);
            console.log("Employee Data Submitted:", employee);
            ShowNotification({ show: true, message: "Employee form submitted successfully.", type: "success" });
            ChangePage("employeeList");
        }
        catch (error: unknown) {
            ShowNotification({ show: true, message: "Error submitting employee form. " + (error as Error).message, type: "error" });
        }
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

                        <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-blue-50 cursor-pointer" onClick={() => ProfileImageClick.current?.click()}>

                            {employee.profileImage ? (
                                <img
                                    src={employee.profileImage}
                                    alt="Employee Profile"
                                    className="h-full w-full object-cover rounded-full"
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
                                value={employee.firstName}
                                onChange={(e) => setEmployee(prev => ({ ...prev, firstName: e.target.value }))}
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
                                value={employee.middleName}
                                onChange={(e) => setEmployee(prev => ({ ...prev, middleName: e.target.value }))}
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
                                value={employee.lastName}
                                onChange={(e) => setEmployee(prev => ({ ...prev, lastName: e.target.value }))}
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
                                value={employee.dateOfBirth}
                                onChange={(e) => setEmployee(prev => ({ ...prev, dateOfBirth: e.target.value }))}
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
                                value={employee.gender}
                                onChange={(e) => setEmployee(prev => ({ ...prev, gender: e.target.value }))}
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 cursor-pointer"
                            >
                                <option value="" disabled>Select Gender</option>
                                <option className='cursor-pointer'>Male</option>
                                <option className='cursor-pointer'>Female</option>
                                <option className='cursor-pointer'>Other</option>
                                <option className='cursor-pointer'>Prefer not to say</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Marital Status
                            </label>
                            <select
                                defaultValue=""
                                value={employee.maritalStatus}
                                onChange={(e) => setEmployee(prev => ({ ...prev, maritalStatus: e.target.value }))}
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 cursor-pointer"
                            >
                                <option value="" disabled>Select Status</option>
                                <option className='cursor-pointer'>Single</option>
                                <option className='cursor-pointer'>Married</option>
                                <option className='cursor-pointer'>Other</option>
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
                                value={employee.email}
                                onChange={(e) => setEmployee(prev => ({ ...prev, email: e.target.value }))}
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
                                maxLength={10}
                                value={employee.phoneNumber}
                                onChange={(e) => setEmployee(prev => ({ ...prev, phoneNumber: e.target.value }))}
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
                                maxLength={10}
                                value={employee.alternatePhone}
                                onChange={(e) => setEmployee(prev => ({ ...prev, alternatePhone: e.target.value }))}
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
                                value={employee.address}
                                onChange={(e) => setEmployee(prev => ({ ...prev, address: e.target.value }))}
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
                                value={employee.employeeCode}
                                onChange={(e) => setEmployee(prev => ({ ...prev, employeeCode: e.target.value }))}
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 bg-gray-100 cursor-not-allowed"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Department <span className="text-red-500">*</span>
                            </label>
                            <select
                                required
                                value={employee.department}
                                onChange={(e) => setEmployee(prev => ({ ...prev, department: e.target.value }))}
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 cursor-pointer"
                            >
                                <option value="" disabled>Select Department</option>
                                {departments.length === 0 ? (
                                    <option value="" disabled>Loading Departments...</option>
                                ) : (
                                    departments.map((dept) => (
                                        <option key={dept.id} value={dept.id} className='cursor-pointer'>
                                            {dept.name}
                                        </option>
                                    ))
                                )}
                                {/* <option value='234'>IT</option>
                                <option>HR</option>
                                <option>Finance</option>
                                <option>Marketing</option>
                                <option>Sales</option>
                                <option>Operations</option> */}
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Designation <span className="text-red-500">*</span>
                            </label>
                            <select
                                required
                                value={employee.designation}
                                onChange={(e) => setEmployee(prev => ({ ...prev, designation: e.target.value }))}
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 cursor-pointer"
                            >
                                <option value="" disabled>Select Designation</option>
                                {designations.length === 0 ? <option value="" disabled>Loading Designations...</option> : (
                                    designations.map((desig) => (
                                        <option key={desig.id} value={desig.id} className='cursor-pointer'>
                                            {desig.title}
                                        </option>
                                    ))
                                )}
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Employment Type <span className="text-red-500">*</span>
                            </label>
                            <select
                                required
                                value={employee.employmentType}
                                onChange={(e) => setEmployee(prev => ({ ...prev, employmentType: e.target.value }))}
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 cursor-pointer"
                            >
                                <option value="" disabled>Select Type</option>
                                <option className='cursor-pointer' value="Full Time">Full Time</option>
                                <option className='cursor-pointer' value="Part Time">Part Time</option>
                                <option className='cursor-pointer' value="Contract">Contract</option>
                                <option className='cursor-pointer' value="Internship">Internship</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Joining Date <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="date"
                                value={employee.joiningDate}
                                onChange={(e) => setEmployee(prev => ({ ...prev, joiningDate: e.target.value }))}
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 cursor-text"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Reporting Manager <span className="text-red-500">*</span>
                            </label>
                            <select
                                required
                                value={employee.reportingManager}
                                onChange={(e) => setEmployee(prev => ({ ...prev, reportingManager: e.target.value }))}
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 cursor-pointer"
                            >
                                <option value="" disabled>Select Manager</option>
                                {reportingManagers.length === 0 ? <option> No managers available </option> : 
                                reportingManagers.map((manager) => (
                                    <option key={manager.employeeCode} value={manager.employeeCode}>
                                        ({manager.employeeCode}) {manager.firstName} {manager.middleName} {manager.lastName}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Work Location <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                placeholder="Enter work location"
                                value={employee.workLocation}
                                onChange={(e) => setEmployee(prev => ({ ...prev, workLocation: e.target.value }))}
                                required
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Employment Status <span className="text-red-500">*</span>
                            </label>
                            <select
                                required
                                disabled
                                value={employee.employmentStatus}
                                onChange={(e) => setEmployee(prev => ({ ...prev, employmentStatus: e.target.value }))}
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 cursor-pointer disabled:bg-gray-100 disabled:cursor-not-allowed"
                            >
                                <option disabled>Select Employment Status</option>
                                <option className='cursor-pointer' value="Active">Active</option>
                                <option className='cursor-pointer' value="Inactive">Inactive</option>
                                <option className='cursor-pointer' value="On Leave">On Leave</option>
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
                                value={employee.annualCTC}
                                onChange={(e) => setEmployee(prev => ({ ...prev, annualCTC: Number(e.target.value) }))}
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 aria-invalid:border-red-500 aria-invalid:ring-1 aria-invalid:ring-red-500"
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
                                value={employee.basicSalary}
                                onChange={(e) => setEmployee(prev => ({ ...prev, basicSalary: Number(e.target.value) }))}
                                aria-invalid={employee.basicSalary < 0 || employee.basicSalary > employee.annualCTC}
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 aria-invalid:border-red-500 aria-invalid:ring-1 aria-invalid:ring-red-500"
                            />
                            <p className={`mt-1 h-2 text-sm ${employee.basicSalary < 0 || employee.basicSalary > employee.annualCTC ? 'text-red-600' : 'text-gray-500 hidden'}`}>
                                {employee.basicSalary < 0 || employee.basicSalary > employee.annualCTC ? '🛑 Basic salary must be between 0 and Annual CTC.' : ''}
                            </p>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Payment Type
                            </label>
                            <select
                                value={employee.paymentType}
                                onChange={(e) => setEmployee(prev => ({ ...prev, paymentType: e.target.value }))}
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 cursor-pointer"
                            >
                                <option className='cursor-pointer' value="Monthly">Monthly</option>
                                <option className='cursor-pointer' value="Weekly">Weekly</option>
                                <option className='cursor-pointer' value="Hourly">Hourly</option>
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
export type { IDepartment };
