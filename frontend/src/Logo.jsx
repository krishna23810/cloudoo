import React from 'react';
import { Link } from 'react-router';

export default function Logo({ footer = false, dark = false }) {
  return (
    <Link
      className={`relative block shrink-0 ${dark ? 'text-white' : 'text-[#12151a]'} ${
        footer ? 'h-8 w-33' : 'h-9 w-[148.5px]'
      }`}
      to="/"
      aria-label="Oddsteal home"
    >
      <img
        className="absolute top-0 left-0"
        src={footer ? "/footer-symbol.svg" : "/nav-symbol.svg"}
        alt=""
      />
      <span
        className={`absolute font-heading font-semibold ${
          footer
            ? 'left-[29px] top-px text-[23px] leading-[30px] tracking-[.115px]'
            : 'left-[32.625px] top-[1.125px] text-[25.875px] leading-[33.75px] tracking-[.1294px]'
        }`}
      >
        DDSTEAL
      </span>
      <img
        className={`absolute ${
          footer ? 'left-[23px] top-[26px]' : 'left-[25.875px] top-[29.25px]'
        }`}
        src={footer ? "/footer-line.svg" : "/nav-line.svg"}
        alt=""
      />
    </Link>
  );
}
