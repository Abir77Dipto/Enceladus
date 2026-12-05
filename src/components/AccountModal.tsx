import React, { useState } from 'react';
import { X } from 'lucide-react';

interface AccountModalProps {
  open: boolean;
  onClose: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({ open, onClose }) => {
  const [username, setUsername] = useState('');
  const [passcode, setPasscode] = useState('');
  const [signedInUser, setSignedInUser] = useState<string | null>(null);
  const [error, setError] = useState('');

  if (!open) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || passcode.trim().length < 4) {
      setError('Enter a member handle and a 4+ character passcode.');
      return;
    }
    setError('');
    setSignedInUser(username.trim());
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Member Access"
    >
      <div className="w-full max-w-md bg-[#FAF7F2] dark:bg-[#191816] border border-black/10 dark:border-white/10 rounded-lg shadow-2xl p-6 space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-semibold text-[#191816] dark:text-[#F2EFE9]">
            {signedInUser ? 'Member Profile' : 'Member Sign In'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close member dialog"
            className="p-1.5 rounded-md hover:bg-black/5 dark:hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {signedInUser ? (
          <div className="space-y-4">
            <p className="text-sm text-[#4B4742] dark:text-[#C5BFB6]">
              Signed in as <span className="font-semibold text-[#191816] dark:text-[#F2EFE9]">{signedInUser}</span>.
            </p>
            <button
              type="button"
              onClick={() => {
                setSignedInUser(null);
                setUsername('');
                setPasscode('');
              }}
              className="w-full py-2.5 text-xs font-semibold uppercase tracking-widest rounded-md border border-black/15 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="member-handle"
                className="block text-xs font-medium text-[#4B4742] dark:text-[#C5BFB6] mb-1"
              >
                Member Handle
              </label>
              <input
                id="member-handle"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter member handle"
                className="w-full px-3 py-2 text-sm rounded-md border border-black/15 dark:border-white/15 bg-white/70 dark:bg-[#111110]"
              />
            </div>

            <div>
              <label
                htmlFor="member-passcode"
                className="block text-xs font-medium text-[#4B4742] dark:text-[#C5BFB6] mb-1"
              >
                Passcode
              </label>
              <input
                id="member-passcode"
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode"
                className="w-full px-3 py-2 text-sm rounded-md border border-black/15 dark:border-white/15 bg-white/70 dark:bg-[#111110]"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs text-red-700 dark:text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-md bg-[#191816] text-[#F3EFE8] dark:bg-[#F2EFE9] dark:text-[#111110] text-xs font-semibold uppercase tracking-widest hover:opacity-90"
            >
              Sign In
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
