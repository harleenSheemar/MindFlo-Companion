import { useAuth } from '../context/AuthContext';
import { FaUserSecret, FaCopy } from 'react-icons/fa';
import { useState } from 'react';

const ProfilePage = () => {
  const { currentUser, loading } = useAuth();
  const [copied, setCopied] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-24 px-4">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center">
          <p className="text-gray-500">Loading session details...</p>
        </div>
      </div>
    );
  }

  const handleCopyId = () => {
    if (currentUser?._id) {
      navigator.clipboard.writeText(currentUser._id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-10 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-gray-100 shadow-sm p-8 text-center">
        
        <div className="w-24 h-24 mx-auto rounded-full bg-emerald-50 border-4 border-emerald-100 flex items-center justify-center text-emerald-600 text-5xl mb-6">
          <FaUserSecret />
        </div>

        <h1 className="text-2xl font-bold text-gray-800 mb-2">Anonymous Session Active</h1>
        <p className="text-gray-500 mb-8 max-w-md mx-auto">
          Your identity is completely private. You are currently using an anonymous session. All your assessment history and appointments are tied exclusively to this session.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 text-left max-w-md mx-auto">
          <p className="text-sm text-gray-500 font-semibold mb-2">Anonymous Session ID</p>
          <div className="flex items-center justify-between gap-3 bg-white border border-gray-200 rounded-lg p-3">
            <code className="text-gray-700 text-sm truncate">{currentUser?._id || 'No ID available'}</code>
            <button 
              onClick={handleCopyId}
              className="text-emerald-600 hover:text-emerald-700 transition"
              title="Copy ID"
            >
              <FaCopy />
            </button>
          </div>
          {copied && <p className="text-xs text-emerald-600 mt-2 text-right">Copied to clipboard!</p>}
        </div>

        <div className="mt-8 bg-amber-50 border border-amber-100 rounded-xl p-4 text-amber-800 text-sm text-left max-w-md mx-auto">
          <strong>Note:</strong> Because this is an anonymous session, logging out or clearing your browser data will permanently remove access to your history and appointments.
        </div>

      </div>
    </div>
  );
};

export default ProfilePage;
