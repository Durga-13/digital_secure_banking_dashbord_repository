import { Link } from "react-router-dom";
import { useState } from "react";

function Register() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* LEFT SECTION */}
      <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-12">
        <div>
          <h1 className="text-3xl font-bold">DigiBank</h1>
        </div>

        <div>
          <h2 className="text-4xl font-bold leading-tight">
            Start Your Digital <br /> Banking Journey
          </h2>
          <p className="mt-4 text-blue-100 max-w-md">
            Create your account and manage all your bank accounts securely in
            one modern dashboard.
          </p>

          <ul className="mt-6 space-y-3 text-blue-100">
            <li>✔ Link multiple bank accounts</li>
            <li>✔ Track all transactions</li>
            <li>✔ Secure & private</li>
          </ul>
        </div>

        <p className="text-sm text-blue-200">© 2026 DigiBank</p>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center justify-center bg-gray-100 dark:bg-gray-900 p-6">
        <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Create your account
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Get started with DigiBank
          </p>

          <form className="mt-6 space-y-4">
            {/* Full Name */}
            <input
              type="text"
              placeholder="Full Name"
              className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none bg-transparent text-gray-900 dark:text-white"
            />

            {/* Email */}
            <input
              type="email"
              placeholder="Email Address"
              className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none bg-transparent text-gray-900 dark:text-white"
            />

            {/* Password */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none bg-transparent text-gray-900 dark:text-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-sm text-gray-500"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {/* Password Rules */}
            <ul className="text-sm text-gray-500 dark:text-gray-400 list-disc ml-5">
              <li>At least 6 characters</li>
              <li>Contains a number</li>
              <li>Contains a letter</li>
            </ul>

            {/* Confirm Password */}
            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none bg-transparent text-gray-900 dark:text-white"
            />

            {/* Terms */}
            <label className="flex items-center text-sm text-gray-600 dark:text-gray-400">
              <input type="checkbox" className="mr-2" />
              I agree to the Terms & Privacy Policy
            </label>

            {/* Button */}
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold hover:opacity-90 transition"
            >
              Create Account →
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
