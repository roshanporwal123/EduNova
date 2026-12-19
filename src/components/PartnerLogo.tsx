import { useState } from 'react';
import { HiringPartner } from '../data/edunovaData';

interface PartnerLogoProps {
  partner: HiringPartner;
}

export function PartnerLogo({ partner }: PartnerLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={`inline-flex items-center h-10 sm:h-11 font-display text-2xl sm:text-[26px] font-extrabold tracking-tight whitespace-nowrap select-none ${partner.brandColorClass}`}
      >
        {partner.name}
      </span>
    );
  }

  return (
    <img
      src={partner.logoPath}
      alt={partner.name}
      title={partner.name}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-auto object-contain select-none ${
     ['Freshworks', 'TCS', 'Wipro'].includes(partner.name)
      ? 'h-16 sm:h-20'
      : 'h-10 sm:h-11'
      }`}
    />
  );
}
