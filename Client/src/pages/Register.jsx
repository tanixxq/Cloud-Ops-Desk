
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  ShieldCheck,
  ArrowRight,
  UserPlus,
} from 'lucide-react';
import { useAuth } from '../context/authContext';

const Register = () => {
  const navigate = useNavigate();
  const { register, loading } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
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

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (formData.password.length < 8) {
      setError('Password must contain at least 8 characters.');
      return;
    }

    try {
      await register(
        formData.name,
        formData.email,
        formData.password
      );

      navigate('/dashboard');
    } catch (error) {
      setError(
        error.response?.data?.message ||
          'Unable to create your account. Please try again.'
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

        {/* Registration panel */}
        <div className="rounded-lg border border-[#263D55] bg-[#1B2B40] p-7 shadow-xl sm:p-8">
          <div className="mb-6">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-md bg-[#263D55]">
              <UserPlus size={18} className="text-[#65B6C8]" />
            </div>

            <h2 className="text-xl font-semibold text-[#E8EDF2]">
              Create your account
            </h2>

            <p className="mt-1 text-sm text-[#8295AA]">
              Get started with your cloud operations workspace.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Full name */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-[#A7B5C5]"
              >
                Full name
              </label>

              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                minLength={2}
                maxLength={60}
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full rounded-md border border-[#263D55] bg-[#142238] px-3.5 py-3 text-sm text-[#E8EDF2] outline-none placeholder:text-[#8295AA] focus:border-[#65B6C8]"
              />
            </div>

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
                  autoComplete="new-password"
                  required
                  minLength={8}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="At least 8 characters"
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

            {/* Confirm password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-medium text-[#A7B5C5]"
              >
                Confirm password
              </label>

              <div className="relative">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter your password"
                  className="w-full rounded-md border border-[#263D55] bg-[#142238] px-3.5 py-3 pr-11 text-sm text-[#E8EDF2] outline-none placeholder:text-[#8295AA] focus:border-[#65B6C8]"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword((previous) => !previous)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8295AA] transition hover:text-[#E8EDF2]"
                  aria-label={
                    showConfirmPassword ? 'Hide password' : 'Show password'
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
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
              {loading ? 'Creating account...' : 'Create account'}
              {!loading && <ArrowRight size={17} />}
            </button>
          </form>

          <div className="my-6 border-t border-[#263D55]" />

          <p className="text-center text-sm text-[#8295AA]">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-medium text-[#65B6C8] transition hover:text-[#82C9D7]"
            >
              Sign in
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

export default Register;
