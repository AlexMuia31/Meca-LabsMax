"use client";
import { useEffect, useState } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Toolbar from "@mui/material/Toolbar";
import MenuRounded from "@mui/icons-material/MenuRounded";
import CloseRounded from "@mui/icons-material/CloseRounded";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

export const NAV = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#team", label: "About" },
  { href: "#mockup", label: "Try a mockup" },
  { href: "#faq", label: "FAQ" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <AppBar
      id="top"
      position="sticky"
      elevation={0}
      color="transparent"
      sx={(t) => ({
        backdropFilter: "blur(12px)",
        background: "rgba(11,12,15,.8)",
        borderBottom: "1px solid",
        borderColor: scrolled ? "divider" : "transparent",
        transition: "border-color .2s",
        ...t.applyStyles("light", { background: "rgba(246,247,250,.85)" }),
      })}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ height: 72, gap: 1 }}>
          <Logo />
          <Box
            component="nav"
            aria-label="Main"
            sx={{ mx: "auto", display: { xs: "none", md: "flex" }, gap: 4 }}
          >
            {NAV.map((n) => (
              <Box
                key={n.href}
                component="a"
                href={n.href}
                sx={{
                  color: "text.secondary",
                  textDecoration: "none",
                  fontSize: "0.95rem",
                  fontWeight: 500,
                  "&:hover": { color: "text.primary" },
                }}
              >
                {n.label}
              </Box>
            ))}
          </Box>
          <Box
            sx={{
              ml: { xs: "auto", md: 0 },
              display: "flex",
              alignItems: "center",
              gap: 1.5,
            }}
          >
            <ThemeToggle />
            <Button
              href="#contact"
              variant="contained"
              sx={{ display: { xs: "none", md: "inline-flex" }, minHeight: 42 }}
            >
              Book a call
            </Button>
            <IconButton
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              sx={{ display: { md: "none" }, color: "text.primary" }}
            >
              <MenuRounded />
            </IconButton>
          </Box>
        </Toolbar>
      </Container>
      <Drawer
        anchor="top"
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{
          paper: { sx: { bgcolor: "background.default", pt: 2, pb: 3 } },
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: 2,
            pb: 1,
          }}
        >
          <Logo />
          <IconButton aria-label="Close menu" onClick={() => setOpen(false)}>
            <CloseRounded />
          </IconButton>
        </Box>
        <List>
          {[...NAV, { href: "#contact", label: "Book a call" }].map((n) => (
            <ListItemButton
              key={n.href}
              component="a"
              href={n.href}
              onClick={() => setOpen(false)}
              sx={{ px: 3 }}
            >
              <ListItemText
                primary={n.label}
                slotProps={{
                  primary: { sx: { fontWeight: 600, fontSize: "1.1rem" } },
                }}
              />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    </AppBar>
  );
}
