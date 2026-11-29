import { useState } from 'react';
import { Bug, RotateCcw, X } from 'lucide-react';
import { useAuth, type MockPreset } from '../../context/AuthContext';

const PRESETS: { id: MockPreset; label: string }[] = [
  { id: 'logged_out', label: 'Logged Out' },
  { id: 'needs_onboarding', label: 'No @username' },
  { id: 'ready_to_join', label: 'Ready to Join' },
  { id: 'joined_user', label: 'Joined Waitlist' },
  { id: 'creator_pending', label: 'Creator: Pending' },
  { id: 'creator_approved', label: 'Creator: Approved' },
  { id: 'creator_rejected', label: 'Creator: Rejected' },
];

export default function DevMenu() {
  if (!import.meta.env.DEV) return null;

  const [open, setOpen] = useState(false);
  const { user, isMocked, applyMockPreset, refreshSession } = useAuth();

  return (
    <div className="fixed bottom-4 left-4 z-[9999]">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full border border-[#2878F0]/40 bg-[#151619]/95 px-3.5 py-2 text-xs font-bold text-white shadow-xl backdrop-blur-md transition hover:border-[#F46B2C]/60"
        >
          <Bug size={14} className="text-[#F46B2C]" />
          <span>DEV</span>
          {isMocked && (
            <span className="h-2 w-2 rounded-full bg-amber-400" title="Mock active" />
          )}
        </button>
      ) : (
        <div className="w-64 rounded-2xl border border-white/15 bg-[#151619]/95 p-3.5 text-white shadow-2xl backdrop-blur-md">
          <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#70A9FF]">
              <Bug size={13} className="text-[#F46B2C]" />
              <span>LOCAL STATE MOCKS</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close dev menu"
              className="rounded-lg p-1 text-white/50 hover:bg-white/10 hover:text-white"
            >
              <X size={14} />
            </button>
          </div>

          <p className="mb-2.5 truncate text-[11px] text-white/45">
            {user
              ? `@${user.username || '(no handle)'} · ${user.approval_status || 'none'}`
              : 'No user (signed out)'}
          </p>

          <div className="grid grid-cols-1 gap-1.5">
            {PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyMockPreset(preset.id)}
                className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#090a0c] px-3 py-1.5 text-left text-xs font-medium text-white/80 transition hover:border-[#2878F0]/40 hover:text-white"
              >
                <span>{preset.label}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => void refreshSession()}
            className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-white/75 transition hover:bg-white/[0.08] hover:text-white"
          >
            <RotateCcw size={12} />
            <span>Reset to real /users/me</span>
          </button>
        </div>
      )}
    </div>
  );
}