import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const AuthForm = ({ type = 'login' }) => {
  const isLogin = type === 'login';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(`${type} data:`, formData);
  };

  return (
    <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">
      <h2 className="text-3xl font-black text-slate-950">
        {isLogin ? 'Welcome Back' : 'Create Account'}
      </h2>
      <p className="mt-2 text-slate-500">
        {isLogin ? 'Login to continue your booking.' : 'Sign up to start booking packages.'}
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        {!isLogin && (
          <div>
            <label className="mb-2 block text-sm font-bold text-slate-700">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-sky-500"
              placeholder="Enter your full name"
            />
          </div>
        )}

        <div>
          <label className="mb-2 block text-sm font-bold text-slate-700">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-sky-500"
            placeholder="Enter your email"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-slate-700">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-sky-500"
            placeholder="Enter your password"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-2xl bg-slate-950 px-4 py-3 font-bold text-white transition hover:bg-sky-600"
        >
          {isLogin ? 'Login' : 'Create Account'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
        <Link
          to={isLogin ? '/register' : '/login'}
          className="font-bold text-sky-600 hover:underline"
        >
          {isLogin ? 'Sign up' : 'Login'}
        </Link>
      </p>
    </div>
  );
};

export default AuthForm;