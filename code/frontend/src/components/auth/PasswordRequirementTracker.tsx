import React from 'react';
import { Check, X } from 'lucide-react';

interface PasswordRequirementTrackerProps {
  password?: string;
}

export const PasswordRequirementTracker: React.FC<PasswordRequirementTrackerProps> = ({
  password = '',
}) => {
  const requirements = [
    {
      id: 'length',
      label: 'At least 8 characters',
      met: password.length >= 8,
    },
    {
      id: 'uppercase',
      label: 'At least one uppercase letter (A-Z)',
      met: /[A-Z]/.test(password),
    },
    {
      id: 'lowercase',
      label: 'At least one lowercase letter (a-z)',
      met: /[a-z]/.test(password),
    },
    {
      id: 'number',
      label: 'At least one number (0-9)',
      met: /[0-9]/.test(password),
    },
  ];

  const metCount = requirements.filter((r) => r.met).length;

  const getStrength = () => {
    if (!password) return { label: '', percent: 0, color: 'bg-neutral-200' };
    if (metCount <= 1) return { label: 'Weak', percent: 25, color: 'bg-rose-500', text: 'text-rose-500' };
    if (metCount <= 3) return { label: 'Medium', percent: 65, color: 'bg-amber-500', text: 'text-amber-600' };
    return { label: 'Strong', percent: 100, color: 'bg-emerald-500', text: 'text-emerald-600' };
  };

  const strength = getStrength();

  return (
    <div className="mt-3 p-3.5 bg-neutral-50 rounded-xl border border-neutral-200/70 text-xs space-y-3 transition-all duration-200">
      {/* Strength Bar */}
      {password.length > 0 && (
        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-[11px] font-medium text-neutral-600">
            <span>Password Strength:</span>
            <span className={`font-semibold ${strength.text}`}>{strength.label}</span>
          </div>
          <div className="w-full bg-neutral-200 h-1.5 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${strength.color}`}
              style={{ width: `${strength.percent}%` }}
            />
          </div>
        </div>
      )}

      {/* Requirements List */}
      <div className="space-y-1.5">
        <p className="font-semibold text-neutral-600 text-[11px] uppercase tracking-wider">Requirements</p>
        <div className="grid grid-cols-1 gap-1.5">
          {requirements.map((req) => (
            <div key={req.id} className="flex items-center gap-2">
              <div
                className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
                  req.met
                    ? 'bg-emerald-500 text-white'
                    : password.length > 0
                    ? 'bg-rose-100 text-rose-500'
                    : 'bg-neutral-200 text-neutral-400'
                }`}
              >
                {req.met ? (
                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                ) : (
                  <X className="w-2.5 h-2.5 stroke-[3]" />
                )}
              </div>
              <span
                className={`transition-colors duration-200 ${
                  req.met
                    ? 'text-emerald-700 font-medium'
                    : password.length > 0
                    ? 'text-neutral-500'
                    : 'text-neutral-500'
                }`}
              >
                {req.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
