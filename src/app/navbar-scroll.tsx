"use client";

import { useEffect } from "react";

export default function NavbarScroll() {
  useEffect(() => {
    const navbar = document.getElementById("navbar");

    const onScroll = () => {
      if (!navbar) return;
      navbar.classList.toggle("scrolled", window.scrollY > 40);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return null;
}
