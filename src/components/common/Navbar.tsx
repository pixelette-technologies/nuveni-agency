"use client";

import React, { useEffect, useRef } from "react";
import BrandLogo from "./BrandLogo";
import Container from "./Container";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "../feature";
import { navCta, primaryNav } from "@/data/navigation";
import { siteConfig } from "@/config/site";
import { IoIosArrowDown } from "react-icons/io";

export default function Navbar() {
  const drawer = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();

  const closeDrawer = () => {
    if (drawer.current) drawer.current.open = false;
  };

  useEffect(closeDrawer, [pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && drawer.current?.open) {
        closeDrawer();
        drawer.current?.querySelector<HTMLElement>("summary")?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className='site-header'>
      <Container className='main'>
        <div className='main_nav'>
          <nav className='site-nav'>
            <Link href='/' aria-label={`${siteConfig.agencyName} home`}>
              <BrandLogo className='site-nav__logo' />
            </Link>
            <div>
              {primaryNav.map(item => (
                <Link key={item.href} href={item.href} className='flink'>
                  {item.title}
                </Link>
              ))}
              <Button to={navCta.to} className='primary btn--pill site-nav__cta'>
                {navCta.label}
              </Button>
            </div>
            <details className='navDrawer' ref={drawer}>
              <summary className='navDrawer__toggle'>
                Menu
                <IoIosArrowDown className='navDrawer__chev' aria-hidden='true' />
              </summary>

              <div className='navDrawer__panel'>
                {primaryNav.map(item => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className='navDrawer__link'
                    onClick={closeDrawer}
                  >
                    {item.title}
                  </Link>
                ))}

                <Button
                  to={navCta.to}
                  className='primary btn--pill navDrawer__cta'
                  onClick={closeDrawer}
                >
                  {navCta.label}
                </Button>
              </div>
            </details>
          </nav>
        </div>
      </Container>
    </div>
  );
}
