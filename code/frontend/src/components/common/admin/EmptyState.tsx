import React from 'react';
import type { LucideIcon } from 'lucide-react';

export interface EmptyStateProps {
  /**
   * The Lucide icon component to display
   */
  icon: LucideIcon;
  /**
   * The main heading text
   */
  title: string;
  /**
   * Supporting description text explaining the empty state
   */
  description?: string;
  /**
   * Label for the primary action button
   */
  actionLabel?: string;
  /**
   * Handler for the primary action button
   */
  onAction?: () => void;
  /**
   * Optional custom class name for the outer container
   */
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
  className = '',
}) => {
  return (
    <div
      className={`flex flex-col items-center justify-center p-8 md:p-12 text-center rounded-2xl bg-[#F9FAFB] border border-[#E5E7EB] ${className}`}
    >
      <div className="w-16 h-16 rounded-full bg-[#C8A97E]/10 flex items-center justify-center mb-5 text-[#C8A97E]">
        <Icon className="w-8 h-8" strokeWidth={1.5} />
      </div>
      
      <h3 className="text-lg font-bold text-[#111827] mb-2">
        {title}
      </h3>
      
      {description && (
        <p className="text-sm text-[#6B7280] max-w-sm mb-6 leading-relaxed">
          {description}
        </p>
      )}
      
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="inline-flex items-center justify-center px-6 py-2.5 rounded-xl bg-[#C8A97E] text-white font-medium text-sm hover:bg-[#A68A61] transition-colors shadow-sm cursor-pointer active:scale-[0.98]"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
