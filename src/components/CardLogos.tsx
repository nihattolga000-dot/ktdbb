import React from 'react';

interface CardAssociationLogoProps {
  association?: string;
}

export const CardAssociationLogo: React.FC<CardAssociationLogoProps> = ({ association }) => {
  const norm = (association || '').toUpperCase();

  if (norm.includes('VISA')) {
    return (
      <svg viewBox="0 0 64 24" className="h-6 w-auto" aria-label="VISA">
        <rect width="64" height="24" rx="4" fill="#1A1F71" />
        <text x="32" y="16" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold" fontFamily="sans-serif" letterSpacing="1">
          VISA
        </text>
      </svg>
    );
  }

  if (norm.includes('MASTER')) {
    return (
      <svg viewBox="0 0 48 28" className="h-7 w-auto" aria-label="Mastercard">
        <circle cx="17" cy="14" r="10" fill="#EB001B" />
        <circle cx="31" cy="14" r="10" fill="#F79E1B" fillOpacity="0.88" />
      </svg>
    );
  }

  if (norm.includes('TROY')) {
    return (
      <svg viewBox="0 0 64 24" className="h-6 w-auto" aria-label="TROY">
        <rect width="64" height="24" rx="4" fill="#0055A5" />
        <text x="32" y="16" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold" fontFamily="sans-serif" letterSpacing="1.5">
          TROY
        </text>
      </svg>
    );
  }

  return null;
};

interface BankBadgeProps {
  bankName?: string;
  cardFamily?: string;
}

const FAMILY_COLORS: Record<string, { bg: string; text: string }> = {
  BONUS: { bg: '#16A34A', text: '#FFFFFF' },
  WORLD: { bg: '#7C3AED', text: '#FFFFFF' },
  MAXIMUM: { bg: '#DB2777', text: '#FFFFFF' },
  AXESS: { bg: '#D97706', text: '#FFFFFF' },
  BANKKART: { bg: '#DC2626', text: '#FFFFFF' },
  PARAF: { bg: '#0284C7', text: '#FFFFFF' },
  CARDFINANS: { bg: '#1D4ED8', text: '#FFFFFF' },
};

export const BankBadge: React.FC<BankBadgeProps> = ({ bankName, cardFamily }) => {
  if (!bankName && !cardFamily) return null;

  const familyKey = (cardFamily || '').toUpperCase();
  const matched = Object.keys(FAMILY_COLORS).find((k) => familyKey.includes(k));
  const style = matched ? FAMILY_COLORS[matched] : { bg: '#334155', text: '#FFFFFF' };

  return (
    <div className="flex items-center gap-2">
      {cardFamily && (
        <span
          className="px-2.5 py-0.5 rounded text-xs font-bold tracking-wide uppercase shadow-sm"
          style={{ backgroundColor: style.bg, color: style.text }}
        >
          {cardFamily}
        </span>
      )}
      {bankName && (
        <span className="text-xs font-medium text-slate-200 truncate max-w-[180px]">
          {bankName}
        </span>
      )}
    </div>
  );
};
