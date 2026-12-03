// Projects.tsx
import Image from "next/image";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import ArrowOutwardRounded from "@mui/icons-material/ArrowOutwardRounded";
import { Section, SectionHead } from "./ui";
import Reveal from "./Reveal";
import { display } from "@/lib/fonts";
import Link from "next/link";

const PROJECTS = [
  {
    t: "CappedRange",
    tag: "BlockChain",
    d: "Capped Range is an NFT gaming project in which players will use their NFT asset to compete in several heads-up single-elimination poker tournaments consisting of 13 rounds each. ",
    li: ["React ", , "Node", "Solidity"],
    img: "/CappedRange.png",
    href: "https://www.cappedrange.gg/",
  },
  {
    t: "Java Self Drive",
    tag: "Logistics",
    d: "Java Self Drive is an online automated car engine and dashboard synced to its fleets’ physical engine and dashboard, which controls the fleets throughout the live trip sessions and this gives the rider 100% control of the car operations.",
    li: ["Flutter", "Dart", "NodeJ"],
    img: "/javaself.png",
    href: "https://play.google.com/store/apps/details?id=com.gtume.drive&hl=en",
  },
  {
    t: "Musa",
    tag: "Fintech",
    d: "Fund your multi-currency wallet via M-Pesa, bank transfer, or stablecoins, issue instant USD virtual cards, and send money worldwide - all from one secure dashboard.",
    li: ["Flutter", "Nextjs", "Solidity", "Nodejs"],
    img: "/musa.png",
  },
  {
    t: "Noma Chain",
    tag: "FinTech",
    d: "Field-management tools for smallholder cooperatives — offline-first crop logging, market prices and SMS alerts.",
    li: ["React ", "solidity", "nodejs"],
    img: "/noma.png",
    href: "https://nomachain.io/",
  },
];

export function Projects() {
  return (
    <Section id="projects">
      <SectionHead
        eyebrow="Selected work"
        title="Projects we're proud of"
        lead="A few recent builds. Every one shipped on time and is still in production today."
      />
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: { xs: 4, md: 3 },
        }}
      >
        {PROJECTS.map((p, i) => {
          const card = (
            <Box
              sx={{
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                borderRadius: "24px",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                height: "100%",
                transition: "border-color 200ms ease, transform 200ms ease",
                "&:hover": {
                  borderColor: "primary.main",
                  transform: "translateY(-4px)",
                },
              }}
            >
              <Box
                sx={{
                  position: "relative",
                  aspectRatio: "16 / 9",
                  overflow: "hidden",
                }}
              >
                <Image
                  src={p.img}
                  alt={`${p.t} product screenshot`}
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  style={{ objectFit: "cover" }}
                />
              </Box>
              <Box
                sx={{
                  p: { xs: 3, md: 3.75 },
                  display: "flex",
                  flexDirection: "column",
                  gap: 1.25,
                  flexGrow: 1,
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Typography variant="h3" sx={{ fontFamily: display }}>
                    {p.t}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      px: 1.25,
                      py: 0.5,
                      borderRadius: "999px",
                      bgcolor: "primary.main",
                      color: "primary.contrastText",
                      fontWeight: 600,
                    }}
                  >
                    {p.tag}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  {p.d}
                </Typography>
                <Box
                  sx={{
                    mt: "auto",
                    pt: 1.5,
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 1,
                  }}
                >
                  {p.li.map((l) => (
                    <Typography
                      key={l}
                      variant="caption"
                      sx={{
                        px: 1.25,
                        py: 0.5,
                        borderRadius: "999px",
                        border: "1px solid",
                        borderColor: "divider",
                        color: "text.secondary",
                      }}
                    >
                      {l}
                    </Typography>
                  ))}
                </Box>
              </Box>
            </Box>
          );

          return (
            <Reveal key={p.t} sx={{ transitionDelay: i % 2 ? "100ms" : "0ms" }}>
              {p.href ? (
                <Link
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "block",
                    height: "100%",
                    color: "inherit",
                    textDecoration: "none",
                  }}
                >
                  {card}
                </Link>
              ) : (
                card
              )}
            </Reveal>
          );
        })}
      </Box>
    </Section>
  );
}
