"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navCta, primaryNav } from "@/data/navigation";
import { siteConfig } from "@/config/site";

export default function Navbar() {
  const pathname = usePathname();
  const menuId = useId();
  const openBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const open = menuPath === pathname;

  useEffect(() => {
    const sync = () => setScrolled(window.scrollY > 16);
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (open) closeBtn.current?.focus();
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        setMenuPath(null);
        openBtn.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className='site-header__inner'>
          <Link href='/' className='site-logo' aria-label={`${siteConfig.agencyName} home`}>
            <img
              className='site-logo__default'
              src='/nuveni-agency.svg'
              alt=''
              width={233}
              height={57}
            />
            <img
              className='site-logo__inverse'
              src='/nuveni-agency-inverse.svg'
              alt=''
              width={233}
              height={57}
            />
          </Link>
          <nav className='site-nav' aria-label='Primary'>
            {primaryNav.map(item => (
              <Link key={item.href} href={item.href}>
                {item.title}
              </Link>
            ))}
            <Link href={navCta.to} className='btn btn--pill site-nav__cta'>
              {navCta.label}
            </Link>
          </nav>
          <button
            ref={openBtn}
            className='menu-btn'
            type='button'
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setMenuPath(pathname)}
          >
            Menu
          </button>
        </div>
      </header>

      <div
        className='nav-overlay'
        id={menuId}
        hidden={!open}
        role='dialog'
        aria-modal='true'
        aria-label='Menu'
      >
        <div className='nav-overlay__top'>
          <img
            src='/nuveni-agency-inverse.svg'
            alt=''
            width={148}
            height={36}
          />
          <button ref={closeBtn} type='button' onClick={() => setMenuPath(null)}>
            Close
          </button>
        </div>
        <ol>
          {primaryNav.map((item, index) => (
            <li key={item.href}>
              <Link href={item.href} onClick={() => setMenuPath(null)}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {item.title}
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
