import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import IconButton from "@mui/material/IconButton";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import LinkedIn from "@mui/icons-material/LinkedIn";
import X from "@mui/icons-material/X";
import GitHub from "@mui/icons-material/GitHub";
import Logo from "./Logo";
import { CONTACT_EMAIL } from "@/lib/faq";

const COLS: [string, [string, string][]][] = [
  [
    "Services",
    [
      ["Mobile apps", "#services"],
      ["Web platforms", "#services"],
      ["Cloud and DevOps", "#services"],
      ["AI and data", "#services"],
      ["Blockchain and crypto", "#services"],
      ["Design and UX", "#services"],
    ],
  ],
  [
    "Company",
    [
      ["Work", "#work"],
      ["Process", "#process"],
      ["About", "#team"],
      ["FAQ", "#faq"],
    ],
  ],
  [
    "Contact",
    [
      [CONTACT_EMAIL, `mailto:${CONTACT_EMAIL}`],
      ["Delaware, USA", "#team"],
      ["Book a call", "#contact"],
    ],
  ],
];

const SOCIALS = [
  {
    icon: <LinkedIn fontSize="small" />,
    label: "LinkedIn",
    href: "",
  },
  { icon: <X fontSize="small" />, label: "X", href: "https://x.com/meca_labs" },
  {
    icon: <GitHub fontSize="small" />,
    label: "GitHub",
    href: "https://github.com/MecaLabs",
  },
];

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "footer",
        borderTop: "1px solid",
        borderColor: "divider",
        color: "text.secondary",
        pt: { xs: 6, md: 10 },
        pb: 4,
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr 1fr", md: "1.6fr 1fr 1fr 1fr" },
            gap: 4,
            mb: 6,
          }}
        >
          <Box sx={{ gridColumn: { xs: "span 2", md: "auto" } }}>
            <Link href="#">
              <Logo />
            </Link>
            <Typography
              variant="body2"
              sx={{ mt: 2, mb: 2.5, maxWidth: "30ch" }}
            >
              Apps people love to use. Built in the USA, delivered around the
              clock.
            </Typography>
            <Box sx={{ display: "flex", gap: 1 }}>
              {SOCIALS.map(({ icon, label, href }) => (
                <IconButton
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  sx={{
                    border: "1px solid",
                    borderColor: "divider",
                    color: "text.primary",
                    "&:hover": {
                      borderColor: "primary.main",
                      color: "primary.main",
                    },
                  }}
                >
                  {icon}
                </IconButton>
              ))}
            </Box>
          </Box>
          {COLS.map(([h, links]) => (
            <div key={h}>
              <Typography
                variant="body2"
                component="h4"
                sx={{ color: "text.primary", fontWeight: 700, mb: 2 }}
              >
                {h}
              </Typography>
              <Box sx={{ display: "grid", gap: 1.25 }}>
                {links.map(([l, href]) => (
                  <Link
                    key={l}
                    href={href}
                    color="inherit"
                    variant="body2"
                    sx={{
                      "&:hover": { color: "text.primary" },
                      overflowWrap: "anywhere",
                    }}
                  >
                    {l}
                  </Link>
                ))}
              </Box>
            </div>
          ))}
        </Box>
        <Box
          sx={{
            borderTop: "1px solid",
            borderColor: "divider",
            pt: 3,
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 1,
            typography: "caption",
          }}
        >
          <span>© {new Date().getFullYear()} MecaLabs Inc</span>
          <span>
            <Link href="#" color="inherit">
              Privacy policy
            </Link>{" "}
            ·{" "}
            <Link href="#" color="inherit">
              Terms
            </Link>
          </span>
        </Box>
      </Container>
    </Box>
  );
}
