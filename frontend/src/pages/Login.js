import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault(); // ✅ stop refresh

    if (!email || !password) {
      setError("Please enter both email and password");
      return;
    }

    setError("");

    // ✅ simple login
    localStorage.setItem("isLoggedIn", "true");

    // ✅ go to dashboard
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-gray-50">

      {/* LEFT */}
      <div className="hidden md:flex flex-col justify-between p-12 bg-gradient-to-br from-blue-700 to-indigo-900 text-white">
        <h1 className="text-3xl font-bold">💳 DigiBank</h1>

        <div>
          <h2 className="text-4xl font-extrabold leading-tight">
            Modern Digital <br /> Banking Dashboard
          </h2>
          <p className="mt-4 text-blue-100 max-w-md">
            Unify all your accounts, track transactions, and manage finances securely.
          </p>
        </div>

        <p className="text-xs text-blue-200">© 2026 DigiBank</p>
      </div>

      {/* RIGHT */}
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

          <h2 className="text-2xl font-bold text-gray-800">
            Welcome back
          </h2>
          <p className="text-gray-500 mt-1">
            Sign in to access your dashboard
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">

            {/* EMAIL */}
            <div>
              <label className="text-sm font-medium">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full mt-1 px-4 py-3 rounded-lg border"
                placeholder="you@example.com"
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label className="text-sm font-medium">Password</label>
              <div className="relative mt-1">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-blue-600 text-white font-semibold"
            >
              Sign In
            </button>
          </form>

          <p className="mt-6 text-center text-sm">
            Don’t have an account?{" "}
            <Link to="/register" className="text-blue-600">
              Create one
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}
