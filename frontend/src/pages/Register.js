import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agree, setAgree] = useState(false);

  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // 🔴 prevent refresh

    // ✅ Basic empty check
    if (!name || !email || !password || !confirmPassword) {
      setError("All fields are required");
      return;
    }

    // ✅ Password rules
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (!/[A-Za-z]/.test(password)) {
      setError("Password must contain at least one letter");
      return;
    }

    if (!/[0-9]/.test(password)) {
      setError("Password must contain at least one number");
      return;
    }

    // ✅ Match password
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    // ✅ Terms checkbox
    if (!agree) {
      setError("You must agree to the Terms & Privacy Policy");
      return;
    }

    // ✅ clear error
    setError("");

    // ✅ Simulate successful register
    console.log("Registered:", { name, email });

    // Optional: auto-login after register
    localStorage.setItem("isLoggedIn", "true");

    // ✅ Go to dashboard
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* LEFT */}
      <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-12">
        <h1 className="text-3xl font-bold">DigiBank</h1>

        <div>
          <h2 className="text-4xl font-bold leading-tight">
            Start Your Digital <br /> Banking Journey
          </h2>
          <p className="mt-4 text-blue-100 max-w-md">
            Create your account and manage all your bank accounts securely.
          </p>

          <ul className="mt-6 space-y-3 text-blue-100">
            <li>✔ Link multiple bank accounts</li>
            <li>✔ Track all transactions</li>
            <li>✔ Secure & private</li>
          </ul>
        </div>

        <p className="text-sm text-blue-200">© 2026 DigiBank</p>
      </div>

      {/* RIGHT */}
      <div className="flex items-center justify-center bg-gray-100 p-6">
        <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Create your account
          </h2>
          <p className="text-gray-600 mt-1">
            Get started with DigiBank
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {/* Name */}
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border"
            />

            {/* Email */}
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border"
            />

            {/* Password */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-sm text-gray-500"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {/* Rules */}
            <ul className="text-sm text-gray-500 list-disc ml-5">
              <li>At least 6 characters</li>
              <li>Contains a number</li>
              <li>Contains a letter</li>
            </ul>

            {/* Confirm */}
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border"
            />

            {/* Terms */}
            <label className="flex items-center text-sm text-gray-600">
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
                className="mr-2"
              />
              I agree to the Terms & Privacy Policy
            </label>

            {/* Error */}
            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}

            {/* Button */}
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold"
            >
              Create Account →
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
