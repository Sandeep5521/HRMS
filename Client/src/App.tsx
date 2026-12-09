import { useState,createContext } from "react";
import Auth from "./components/Auth";
import Notification from "./components/Notification";
import Sidebar from "./components/Sidebar";

const NotificationContext = createContext<(context: { show: boolean; message: string; type: NotificationType }) => void>(() => {});
type NotificationType = "success" | "error" | "info" | "warning";
const PageChangeContext = createContext<(newPage: string) => void>(() => {});

function App() {
  const [Page, setPage] = useState("login"); // State to manage the current page (login or register)
  const [NotifyPopup, setNotifyPopup] = useState<{
    show: boolean;
    message: string;
    type: NotificationType;
  }>({ show: false, message: "", type: "success" }); // State to manage notification visibility and content
  
  const handlePageChange = (newPage: string):void => {
    console.log('Page change requested:', newPage);
    setPage(newPage);
  }
  
  const handleNotificationChange = (context: { show: boolean; message: string; type: NotificationType }) => {
    console.log('Notification context changed:', context);
    setNotifyPopup(context);
  }

  const PageLoad = () => {
    if (Page === "login") return <Auth page="login" />; // Render Login component if Page state is "login"
    if (Page === "register") return <Auth page="register" />; // Render Register component if Page state is "register"
    if (Page === "forgotPassword") return <Auth page="forgotPassword" />; // Render ForgotPassword component if Page state is "forgotPassword"
    if( Page === "dashboard") return <Sidebar page="dashboard" />; // Render Dashboard component if Page state is "dashboard"
    if( Page === "payroll") return <Sidebar page="payroll" />; // Render Payroll component if Page state is "payroll"
    if( Page === "employeeList") return <Sidebar page="employeeList" />; // Render EmployeeList component if Page state is "employeeList"
    if( Page === "employeeForm") return <Sidebar page="employeeForm" />; // Render EmployeeForm component if Page state is "employeeForm"
    if( Page === "attendance") return <Sidebar page="attendance" />; // Render Attendance component if Page state is "attendance"
    if( Page === "jobs") return <Sidebar page="jobs" />; // Render Jobs component if Page state is "jobs"
    if( Page === "candidates") return <Sidebar page="candidates" />; // Render Candidates component if Page state is "candidates"
    if( Page === "calendar") return <Sidebar page="calendar" />; // Render Calendar component if Page state is "calendar"
    if( Page === "helpCenter") return <Sidebar page="helpCenter" />; // Render HelpCenter component if Page state is "helpCenter" 
    // Default case if Page state doesn't match any known page
    console.warn('Unknown page state:', Page);
    return <></>; // Render Home component if Page state is unknown
  }

  return (
    <>
      <Notification
        show={NotifyPopup.show}
        message={NotifyPopup.message}
        type={NotifyPopup.type}
        duration={4000}
        placement="top-center"
        onClose={() => setNotifyPopup({ ...NotifyPopup, show: false })}
      />
      <NotificationContext.Provider value={handleNotificationChange}>
        <PageChangeContext.Provider value={handlePageChange}>
          <PageLoad/>
        </PageChangeContext.Provider>
      </NotificationContext.Provider>
    </>
  );
}

export default App;
export { NotificationContext, PageChangeContext };
