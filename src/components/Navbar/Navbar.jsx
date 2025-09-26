"use client";
import Image from "next/image";
import Link from "next/link";
import styles from "./Navbar.module.css";
import { useEffect } from "react";

const NAVLINKS = [
  { linkName: "Collections", url: "/", id: 1 },
  { linkName: "About Us", url: "/", id: 2 },
  { linkName: "Contact Us", url: "/", id: 3 },
];

function Navbar() {
  return (
    <header className={styles.container}>
      <nav className={styles.header__nav}>
        <div className="logo__wrapper">
          <Link href="/">
            <Image
              src={"/logos/Logo.png"}
              width={180}
              height={24}
              alt="logo"
              priority
            ></Image>
          </Link>
        </div>

        <ul className={styles.nav__links}>
          {NAVLINKS.map((link) => (
            <li key={link.id}>
              <Link href={link.url} className={styles.nav__link}>
                {link.linkName}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
