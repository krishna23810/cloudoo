import React from 'react';
import { Link } from 'react-router';

export default function Logo({ footer = false, dark = false }) {
  if (footer) {
    return (
      <Link
        className={`relative block shrink-0 ${dark ? 'text-white' : 'text-[#12151a]'} h-8 w-33`}
        to="https://oddsteal.tech/"
        aria-label="Oddsteal home"
      >
        <img
          className="absolute top-0 left-0"
          src="/footer-symbol.svg"
          alt=""
        />
        <span className="absolute font-heading font-semibold left-[29px] top-px text-[23px] leading-[30px] tracking-[.115px]">
          DDSTEAL
        </span>
        <img
          className="absolute left-[23px] top-[26px]"
          src="/footer-line.svg"
          alt=""
        />
      </Link>
    );
  }

  return (
    <Link to="/" className="flex items-center gap-2.5 group" aria-label="Cloudoo home">
      <div className="relative h-8 w-7 shrink-0">
        <img
          className="h-full w-full object-contain"
          src="/brand-symbol.svg"
          alt="Cloudoo"
        />
      </div>
      <span
        className={`font-heading font-semibold text-[24px] leading-none tracking-tight ${dark ? 'text-white' : 'text-[#12151a]'
          }`}
      >
        cloudoo
      </span>
      {/* <span className="text-[10px] font-medium tracking-wide text-[#4338ca] bg-indigo-50/80 border border-indigo-100 px-2 py-0.5 rounded-full ml-1">
        by Oddsteal
      </span> */}
    </Link>
  );
}
