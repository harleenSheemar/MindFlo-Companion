import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RegisterPage = () => {
  const { startAnonymousSession, isLoggedIn, loading } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleCreateTokenSession = async () => {
    if (submitting) return;

    try {
      setError('');
      setSubmitting(true);
      await startAnonymousSession();
      navigate('/', { replace: true });
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to create token session. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!loading && isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-16">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Create Token Session</h1>
        <p className="mt-3 text-sm text-slate-600">
          No username or login ID is required. Create a token ID session to start using MindFlo.
        </p>

        {error && (
          <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}

        <button
          type="button"
          onClick={handleCreateTokenSession}
          disabled={submitting || loading}
          className="mt-6 w-full rounded-xl bg-emerald-600 px-4 py-3 font-semibold text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? 'Generating Token ID...' : 'Generate Token ID and Register'}
        </button>

        <p className="mt-5 text-center text-sm text-slate-600">
          Already have a session?{' '}
          <Link to="/login" className="font-semibold text-emerald-700 hover:underline">
            Login with Token ID
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
