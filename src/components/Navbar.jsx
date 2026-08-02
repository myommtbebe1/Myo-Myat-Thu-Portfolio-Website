import React, { useEffect, useRef, useState } from 'react';

const NAV_LINKS = [
  { href: '#home', label: 'Home', icon: 'fa-house' },
  { href: '#about', label: 'About', icon: 'fa-user' },
  { href: '#skills', label: 'Skill', icon: 'fa-star' },
  { href: '#projects', label: 'Projects', icon: 'fa-folder' },
  { href: '#contact', label: 'Contact', icon: 'fa-envelope' },
];

function closeNavbar(nav) {
  const collapse = nav.querySelector('#navbarNav');
  const toggler = nav.querySelector('.navbar-toggler');
  if (!collapse?.classList.contains('show')) return;

  const Collapse = window.bootstrap?.Collapse;
  if (Collapse) {
    const instance = Collapse.getInstance(collapse) ?? new Collapse(collapse, { toggle: false });
    instance.hide();
  } else {
    collapse.classList.remove('show');
    toggler?.setAttribute('aria-expanded', 'false');
  }
}

export default function Navbar() {
  const navRef = useRef(null);
  const [activeHref, setActiveHref] = useState('#home');

  useEffect(() => {
    const handleClickOutside = (event) => {
      const nav = navRef.current;
      if (!nav || nav.contains(event.target)) return;
      closeNavbar(nav);
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.slice(1));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5] }
    );

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavLinkClick = (href) => {
    setActiveHref(href);
    if (navRef.current) closeNavbar(navRef.current);
  };

  return (
    <nav ref={navRef} className="navbar navbar-expand-lg portfolio-navbar  sticky-top">
      <div className="container-fluid portfolio-navbar-container">
        <a className="navbar-brand text-danger portfolio-navbar-brand" href="#home">
          <span className="portfolio-brand-script">P</span>ortfolio
        </a>
        <button
          className="navbar-toggler portfolio-navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse  navbar-collapse portfolio-navbar-collapse" id="navbarNav">
          <ul className="navbar-nav  portfolio-navbar-nav">
            {NAV_LINKS.map((link) => (
              <li className="nav-item" key={link.href}>
                <a
                  className={`nav-link text-danger${activeHref === link.href ? ' active' : ''}`}
                  href={link.href}
                  onClick={() => handleNavLinkClick(link.href)}
                  aria-current={activeHref === link.href ? 'page' : undefined}
                >
                  <i className={`fa-solid ${link.icon} portfolio-nav-icon`} aria-hidden="true" />
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
