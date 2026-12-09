
import {
    AlertCircle,
    ArrowLeft,
    Home
} from "lucide-react";
import {NotificationContext, PageChangeContext} from '../App';
import { useContext } from "react";

const PageNotFound = () => {

    const ChangePage = useContext(PageChangeContext);
    const ShowNotification = useContext(NotificationContext);

    const HandleDashboard = () => {
        ChangePage("dashboard");
        ShowNotification({ show: false, message: "", type: "success" });
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4 py-10">

            <div className="w-full max-w-lg rounded-2xl bg-white p-8 text-center shadow-lg sm:p-12">

                {/* Error Icon */}
                <div className="relative mx-auto mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-blue-50">

                    <AlertCircle
                        size={65}
                        className="text-blue-600"
                        strokeWidth={1.5}
                    />

                    <span className="absolute -right-2 -top-2 rounded-full bg-red-100 px-3 py-1 text-sm font-bold text-red-600">
                        404
                    </span>

                </div>

                {/* Error Heading */}
                <h1 className="mb-3 text-3xl font-bold text-gray-800">
                    Oops! Page Not Found
                </h1>

                {/* Description */}
                <p className="mx-auto mb-8 max-w-sm text-sm leading-6 text-gray-500 sm:text-base">
                    The page you're looking for doesn't exist or may have been moved.
                    Please check the URL or return to your dashboard.
                </p>

                {/* Action Buttons */}
                <div className="flex flex-col justify-center gap-3 sm:flex-row">

                    <button
                        onClick={() => {
                            ChangePage("dashboard");
                            ShowNotification({ show: false, message: "", type: "success" });
                        }}
                        className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-300 px-5 py-3 font-medium text-gray-700 transition hover:bg-gray-50"
                    >
                        <ArrowLeft size={19} />
                        Go Back
                    </button>

                    <button
                        onClick={HandleDashboard}
                        className="flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-medium text-white shadow-sm transition hover:bg-blue-700"
                    >
                        <Home size={19} />
                        Dashboard
                    </button>

                </div>

                {/* Footer */}
                <div className="mt-10 border-t pt-5">

                    <p className="text-xs text-gray-400">
                        HRMS - Human Resource Management System
                    </p>

                </div>

            </div>

        </div>
    );
};

export default PageNotFound;
