import React from 'react';
import { Link } from 'react-router';
import brandSymbol from '../../assets/brand-symbol.svg';
import navSymbol from '../../assets/footer-symbol.svg';
import footerSymbol from '../../assets/footer-line.svg';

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
          src={navSymbol}
          alt=""
        />
        <span className="absolute font-heading font-semibold left-[29px] top-px text-[23px] leading-[30px] tracking-[.115px]">
          DDSTEAL
        </span>
        <img
          className="absolute left-[23px] top-[26px]"
          src={footerSymbol}
          alt=""
        />
      </Link>
    );
  }

  return (
    <Link to="/" className="flex items-center gap-2 sm:gap-2.5 group shrink-0" aria-label="Cloudoo home">
      <div className="relative h-7 w-7 sm:h-8 sm:w-8 shrink-0">
        <img
          className="h-full w-full object-contain"
          src={brandSymbol}
          alt="Cloudoo"
        />
      </div>
      <span
        className={`font-heading font-semibold text-[21px] sm:text-[24px] leading-none tracking-tight ${dark ? 'text-white' : 'text-[#12151a]'
          }`}
      >
        cloudoo
      </span>
      <span className="hidden sm:inline-flex text-[10px] font-medium tracking-wide text-[#4338ca] bg-indigo-50/80 border border-indigo-100 px-2 py-0.5 rounded-full ml-1">
        by Oddsteal
      </span>
    </Link>
  );
}
