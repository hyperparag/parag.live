import React, { useEffect, useState } from "react";
import {
  AiFillFacebook,
  AiFillTwitterSquare,
  AiFillInstagram,
} from "react-icons/ai";
import { BsPinterest } from "react-icons/bs";
import Cookies from "js-cookie";
import jwt_decode from "jwt-decode";
import Link from "next/link";

// The one footer for the whole site: add or change links here only.
const Footer = () => {
  const [user, setUser] = useState();
  const [mounted, setMounted] = useState(false);

  const usersStringfy = Cookies.get("token");
  useEffect(() => {
    // Most pages are built ahead of time, so redraw the year in the browser:
    // otherwise it would stay at the year of the last deploy.
    setMounted(true);
    if (usersStringfy) {
      const user = jwt_decode(usersStringfy);
      setUser(user);
    }
  }, []);

  const socialLinks = [
    { href: "#", icon: AiFillFacebook, label: "Facebook" },
    { href: "", icon: AiFillInstagram, label: "Instagram" },
    { href: "#", icon: AiFillTwitterSquare, label: "Twitter" },
    { href: "#", icon: BsPinterest, label: "Pinterest" },
  ];

  return (
    <footer
      style={{
        background: "var(--surface)",
        borderTop: "1px solid var(--border)",
        marginTop: "40px",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "40px 24px 24px",
        }}
      >
        {/* Nav links */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "24px",
            marginBottom: "24px",
          }}
        >
          {[
            { href: "/", label: "Home" },
            { href: "/about-us", label: "About Us" },
            { href: "/contact-us", label: "Contact" },
            { href: "/blogs", label: "Blogs" },
            { href: "/posting-rules", label: "Posting Rules" },
            { href: "/privacy-policy", label: "Privacy" },
            { href: "/terms", label: "Terms" },
            { href: "/dmca", label: "DMCA" },
            { href: "/referral", label: "Referral" },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              style={{
                color: "var(--text-secondary)",
                textDecoration: "none",
                fontSize: "0.85rem",
                fontWeight: 500,
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.target.style.color = "var(--accent)")}
              onMouseLeave={(e) =>
                (e.target.style.color = "var(--text-secondary)")
              }
            >
              {l.label}
            </Link>
          ))}
          {user?._id && (
            <Link
              href='/recharge-credits/'
              style={{
                color: "var(--text-secondary)",
                textDecoration: "none",
                fontSize: "0.85rem",
                fontWeight: 500,
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.target.style.color = "var(--accent)")}
              onMouseLeave={(e) =>
                (e.target.style.color = "var(--text-secondary)")
              }
            >
              Buy Credit
            </Link>
          )}
        </div>

        {/* <hr
          style={{
            border: "none",
            borderTop: "1px solid var(--border)",
            marginBottom: "24px",
          }}
        /> */}


        <hr
          style={{
            border: "none",
            borderTop: "1px solid var(--border)",
            marginBottom: "20px",
          }}
        />

        {/* Social icons */}
        {/* <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "12px",
            marginBottom: "20px",
          }}
        >
          {socialLinks.map((s) => {
            const Icon = s.icon;
            return (
              <Link
                key={s.label}
                href={s.href}
                target='_blank'
                rel='noopener noreferrer'
                title={s.label}
                style={{
                  width: "36px",
                  height: "36px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "50%",
                  border: "1px solid var(--border)",
                  color: "var(--text-muted)",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--accent)";
                  e.currentTarget.style.color = "var(--accent)";
                  e.currentTarget.style.background = "var(--accent-dim)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.color = "var(--text-muted)";
                  e.currentTarget.style.background = "transparent";
                }}
              >
                <Icon
                  style={{ width: "18px", height: "18px", color: "inherit" }}
                />
              </Link>
            );
          })}
        </div> */}

        {/* Copyright */}
        <p
          style={{
            textAlign: "center",
            fontSize: "0.75rem",
            color: "var(--text-muted)",
          }}
        >
          Copyright &copy; 2009 &ndash;{" "}
          <span key={mounted ? "browser" : "build"} suppressHydrationWarning>
            {new Date().getFullYear()}
          </span>
          . All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
