
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  ShieldCheck,
  ArrowRight,
  LockKeyhole,
} from 'lucide-react';
import { useAuth } from '../context/authContext';

const Login = () => {
  const navigate = useNavigate();
  const { login, loading } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (event) => {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    try {
      await login(formData.email, formData.password);
      navigate('/dashboard');
    } catch (error) {
      setError(
        error.response?.data?.message || 'Unable to log in. Please try again.'
      );
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#101B2C] px-5 py-10 text-[#E8EDF2]">
      <div className="w-full max-w-md">

        {/* Brand */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-[#263D55] bg-[#1B2B40]">
            <ShieldCheck size={25} className="text-[#65B6C8]" />
          </div>

          <h1 className="text-2xl font-semibold tracking-tight">
            CloudOps Desk
          </h1>

          <p className="mt-2 text-sm text-[#8295AA]">
            Cloud incident management
          </p>
        </div>

        {/* Login panel */}
        <div className="rounded-lg border border-[#263D55] bg-[#1B2B40] p-7 shadow-xl sm:p-8">
          <div className="mb-7">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-md bg-[#263D55]">
              <LockKeyhole size={18} className="text-[#65B6C8]" />
            </div>

            <h2 className="text-xl font-semibold text-[#E8EDF2]">
              Welcome back
            </h2>

            <p className="mt-1 text-sm text-[#8295AA]">
              Sign in to access your operations workspace.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-[#A7B5C5]"
              >
                Email address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@company.com"
                className="w-full rounded-md border border-[#263D55] bg-[#142238] px-3.5 py-3 text-sm text-[#E8EDF2] outline-none placeholder:text-[#8295AA] focus:border-[#65B6C8]"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium text-[#A7B5C5]"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full rounded-md border border-[#263D55] bg-[#142238] px-3.5 py-3 pr-11 text-sm text-[#E8EDF2] outline-none placeholder:text-[#8295AA] focus:border-[#65B6C8]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((previous) => !previous)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8295AA] transition hover:text-[#E8EDF2]"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div
                role="alert"
                className="rounded-md border border-[#E58B83]/30 bg-[#E58B83]/10 px-3 py-2.5 text-sm text-[#E58B83]"
              >
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-[#65B6C8] py-3 text-sm font-semibold text-[#101B2C] transition hover:bg-[#82C9D7] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Signing in...' : 'Sign in'}
              {!loading && <ArrowRight size={17} />}
            </button>
          </form>

          <div className="my-6 border-t border-[#263D55]" />

          <p className="text-center text-sm text-[#8295AA]">
            Don't have an account?{' '}
            <Link
              to="/register"
              className="font-medium text-[#65B6C8] transition hover:text-[#82C9D7]"
            >
              Create account
            </Link>
          </p>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-[#8295AA]">
          <ShieldCheck size={13} className="mr-1 inline" />
          Secure access to your cloud operations workspace
        </p>
      </div>
    </main>
  );
};

export default Login;
