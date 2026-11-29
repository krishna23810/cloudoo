import React from 'react';

export default function Logo({ footer = false, dark = false }) {
  return (
    <a
      href="/"
      className={`relative block shrink-0 ${dark ? 'text-white' : 'text-slate-950'} ${
        footer ? 'h-8 w-32' : 'h-9 w-[148.5px]'
      }`}
      aria-label="Oddsteal home"
    >
      <img
        className="absolute top-0 left-0"
        src={footer ? "/footer-symbol.svg" : "/nav-symbol.svg"}
        alt="Oddsteal"
      />
      <span
        className={`absolute font-semibold tracking-tight ${
          footer
            ? 'left-[29px] top-px text-[22px] leading-[30px]'
            : 'left-[32.6px] top-[1.1px] text-[25px] leading-[33.7px]'
        }`}
      >
        DDSTEAL
      </span>
      <img
        className={`absolute ${
          footer ? 'left-[23px] top-[26px]' : 'left-[25.8px] top-[29.2px]'
        }`}
        src={footer ? "/footer-line.svg" : "/nav-line.svg"}
        alt=""
      />
    </a>
  );
}
