import { useState } from "react";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import MoreVertIcon from "@mui/icons-material/MoreVert";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#products", label: "Products" },
  { href: "#pricing", label: "Pricing" },
  { href: "#about", label: "About" },
  { href: "#founder", label: "Founder" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleOpen = (e) => setAnchorEl(e.currentTarget);
  const handleClose = () => setAnchorEl(null);

  return (
    <header>
      <nav>
        <a href="#home" className="logo">
          <svg viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="14" stroke="var(--surface-border)" strokeWidth="1.4" />
            <circle cx="16" cy="16" r="9.5" stroke="#3b82f6" strokeWidth="1.4" strokeDasharray="2 4" />
            <circle cx="16" cy="16" r="6" fill="rgba(59, 130, 246, 0.2)" stroke="#3b82f6" strokeWidth="1.4" />
            <circle cx="27" cy="10" r="1.6" fill="#60a5fa" />
            <text x="16" y="20" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9" fontWeight="800" fill="#ffffff">N</text>
          </svg>
          Neuroculas
        </a>

        <div className="navlinks">
          {NAV_LINKS.map((link) => (
            <a href={link.href} key={link.href}>{link.label}</a>
          ))}
        </div>

        <div className="navcta">
          <a href="#contact" className="btn btn-secondary btn-sm nav-contact-btn">Contact</a>
          <a href="#pricing" className="btn btn-primary btn-sm">Get Started</a>

          <IconButton
            className="nav-menu-btn"
            aria-label="Open navigation menu"
            aria-controls={open ? "nav-menu" : undefined}
            aria-haspopup="true"
            aria-expanded={open ? "true" : undefined}
            onClick={handleOpen}
          >
            <MoreVertIcon />
          </IconButton>
          <Menu
            id="nav-menu"
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "right" }}
            PaperProps={{
              sx: {
                mt: 1,
                borderRadius: "14px",
                border: "1px solid var(--surface-border)",
                backgroundColor: "#141a29",
                color: "#f8fafc",
                boxShadow: "0 24px 60px -20px rgba(0,0,0,.7)",
                minWidth: 190,
              },
            }}
          >
            {NAV_LINKS.map((link) => (
              <MenuItem
                key={link.href}
                component="a"
                href={link.href}
                onClick={handleClose}
                sx={{
                  fontSize: "14.5px",
                  fontWeight: 500,
                  py: 1.1,
                  px: 2.2,
                  color: "#f8fafc",
                  "&:hover": {
                    backgroundColor: "rgba(59, 130, 246, 0.15)",
                    color: "#60a5fa",
                  },
                }}
              >
                {link.label}
              </MenuItem>
            ))}
          </Menu>
        </div>
      </nav>
    </header>
  );
}
