import { useRef, useState,useContext } from 'react'
import { NotificationContext,PageChangeContext } from '../App';

const Login = () => {
    const [Email, setEmail] = useState('');
    const [Password, setPassword] = useState('');
    const [User, setUser] = useState('');
    const [IsEmailInvalid, setIsEmailInvalid] = useState(false);
    const passwordInputRef = useRef<HTMLInputElement | null>(null);
    const ShowNotification = useContext(NotificationContext);
    const ChangePage = useContext(PageChangeContext);

    const handleLoginSubmit = async () => {
        // Handle login logic here
        console.log('Login button clicked');
        console.log('Email:', Email, 'Password:', Password, 'User:', User);

        try {
            let response = await fetch("https://localhost:7074/user/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: User,
                    password: Password
                })
            });
            response = await response.json();
            console.log('Login response:', response);
            //alert('Login successful!'); // Display success message
            ShowNotification({ show: true, message: "Login successful!", type: "success" }); // Show notification for login success
            ChangePage("dashboard"); // Navigate to dashboard page on successful login
        }
        catch (error) {
            console.error('Login failed:', error);
            ShowNotification({ show: true, message: "Login failed! Please check your credentials.", type: "error" }); // Show notification for login failure
        }
    }

    const handleEmailExists = async (): Promise<boolean> => {
        // Handle email exists logic here
        console.log('Checking if email exists:', Email);
        try {
            let response = await fetch(`https://localhost:7074/user?email=${Email}`);
            const data = await response.json();
            if (data.result === "Success") {
                setUser(data.value); // Set the user value from the response
                console.log('Email exists:', data);
                //alert('Email exists!'); // Display success message
                setIsEmailInvalid(false); // Reset email invalid state
                return true; // Email exists
            }
            else {
                console.error('Email does not exist:', data);
                //alert('Email does not exist!'); // Display error message
                setIsEmailInvalid(true);
                //ShowNotification({ show: true, message: "Email does not exist!", type: "error" }); // Show notification for email not existing
                return false; // Email does not exist
            }
        }
        catch (error) {
            console.error('Email exists check failed:', error);
            ShowNotification({ show: true, message: "Error occurred while checking email existence.", type: "error" }); // Show notification for error
            return false;
        }
    };
    return (
        <div className="w-full max-w-md mx-auto">

            <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-800">
                    Sign in
                </h2>
                <p className="mt-2 text-gray-500">
                    Enter your credentials to access your account.
                </p>
            </div>

            <form className="space-y-5" onSubmit={(e) => {
                e.preventDefault();
                handleLoginSubmit();
            }}>

                {/* Email */}
                <div>
                    <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-700 mb-2"
                    >
                        Email Address
                    </label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        aria-invalid={IsEmailInvalid}
                        value={Email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-lg border border-gray-300 px-4 py-3
                    text-gray-800 outline-none transition
                    focus:border-blue-500 focus:ring-2 focus:ring-blue-100 aria-invalid:border-red-500 aria-invalid:text-red-600 autofill:shadow-[inset_0_0_0_1000px_#fff] autofill:text-gray-800"
                        onKeyDown={async (e) => {
                            if (e.key === 'Enter' || e.key === 'Tab') {
                                e.preventDefault(); // Prevent form submission on Enter key
                                const emailExists = await handleEmailExists();
                                if (emailExists) {
                                    passwordInputRef.current?.focus();
                                }
                                console.log('Email:', Email, 'Password:', Password, 'User:', User);
                            }
                        }}
                    />
                    <p className={`mt-1 h-2 text-sm ${IsEmailInvalid ? 'text-red-600' : 'text-gray-500 hidden'}`}>
                        {IsEmailInvalid ? '🛑 Email does not exist.' : ''}
                    </p>
                </div>

                {/* Password */}
                <div>
                    <label
                        htmlFor="password"
                        className="block text-sm font-medium text-gray-700 mb-2"
                    >
                        Password
                    </label>

                    <input
                        ref={passwordInputRef}
                        type="password"
                        placeholder="Enter your password"
                        value={Password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full rounded-lg border border-gray-300 px-4 py-3
                    text-gray-800 outline-none transition
                    focus:border-blue-500 focus:ring-2 focus:ring-blue-100 aria-invalid:border-red-500 aria-invalid:text-red-600 autofill:shadow-[inset_0_0_0_1000px_#fff] autofill:text-gray-800 "
                    />
                </div>

                {/* Remember / Forgot */}
                <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center gap-2 text-gray-600 cursor-pointer">
                        <input
                            type="checkbox"
                            className="h-4 w-4 rounded border-gray-300 text-blue-600
                      focus:ring-blue-500"
                        />
                        Remember me
                    </label>

                    <button
                        type="button"
                        className="font-medium text-blue-600 hover:text-blue-700 cursor-pointer"
                        onClick={()=>{
                            if(IsEmailInvalid || Email === ''){
                                ShowNotification({ show: true, message: "Please enter a valid email before proceeding to forgot password.", type: "error" });
                            }
                            else{
                                ShowNotification({ show: false, message: "", type: "success" });
                                ChangePage('forgotPassword');
                            }
                        }}
                    >
                        Forgot Password?
                    </button>
                </div>

                {/* Login Button */}
                <button
                    type="submit"
                    className="w-full rounded-lg bg-blue-600 px-4 py-3
                  font-semibold text-white shadow-md transition
                  hover:bg-blue-700 focus:outline-none
                  focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 cursor-pointer"
                >
                    Sign In
                </button>

            </form>

            {/* Footer */}
            <p className="mt-8 text-center text-sm text-gray-500">
                © {new Date().getFullYear()} HRMS. All rights reserved.
            </p>
            
            <div className="mt-6 text-center">
                <span className="text-sm text-gray-500">
                  Don't have an account?
                </span>

                <button
                  type="button"
                  onClick={()=>{ 
                    ShowNotification({ show: false, message: "", type: "success" });
                    ChangePage('register');
                  }}
                  className="ml-2 text-sm font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
                >
                  Sign Up
                </button>
            </div>

        </div>
    )
}

export default Login
