import Image from "next/image";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import { Section, SectionHead } from "./ui";
import Reveal from "./Reveal";
import { display } from "@/lib/fonts";

type Case = {
  img: string;
  alt: string;
  tag: string;
  metric: string;
  unit: string;
  title?: string;
  text: string;
  layout: "big" | "side" | "half";
};
const CASES: Case[] = [
  {
    img: "case-health",
    alt: "Phone showing a clinic appointment booking screen",
    tag: "Healthcare · Mobile app",
    metric: "9 → 2",
    unit: "minutes",
    title: "Patient booking for a 40-clinic network",
    text: "A redesigned scheduling flow that cut booking time by more than three quarters.",
    layout: "big",
  },
  {
    img: "case-fintech",
    alt: "Phone showing an identity verification selfie step",
    tag: "Fintech · Onboarding",
    metric: "< 4",
    unit: "min to open an account",
    text: "Identity checks and account opening, start to finish on mobile.",
    layout: "side",
  },
  {
    img: "case-logistics",
    alt: "Laptop showing a real-time fleet tracking map",
    tag: "Logistics · Web platform",
    metric: "12",
    unit: "countries, one platform",
    title: "Real-time fleet tracking",
    text: "A live map and dispatch dashboard shared by operations teams across 12 countries.",
    layout: "half",
  },
];

export default function Work() {
  return (
    <Section>
      <SectionHead
        eyebrow=""
        title="Products that moved the numbers"
        lead="A few recent builds. Every project starts with the metric that matters to the business, and we design backwards from it."
      />
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(12, 1fr)",
          gap: 2.5,
        }}
      >
        {CASES.map((c) => {
          const row = c.layout !== "side";
          return (
            <Reveal
              key={c.img}
              sx={{
                gridColumn: {
                  xs: "span 12",
                  md:
                    c.layout === "big"
                      ? "span 7"
                      : c.layout === "side"
                        ? "span 5"
                        : "span 12",
                },
              }}
            >
              <Box
                component="a"
                href="#contact"
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: { xs: "column", md: row ? "row" : "column" },
                  bgcolor: "background.paper",
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: "24px",
                  overflow: "hidden",
                  textDecoration: "none",
                  color: "inherit",
                  transition: "transform .25s, border-color .25s",
                  "&:hover": {
                    transform: "translateY(-3px)",
                    borderColor: "primary.main",
                  },
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    flex: row
                      ? { md: c.layout === "big" ? "0 0 50%" : "0 0 47%" }
                      : undefined,
                    aspectRatio: { xs: "4 / 3", md: row ? "auto" : "16 / 10" },
                    minHeight: { md: row ? 260 : undefined },
                  }}
                >
                  <Image
                    src={`/assets/${c.img}.webp`}
                    alt={c.alt}
                    fill
                    sizes="(max-width: 900px) 100vw, 50vw"
                    style={{ objectFit: "cover" }}
                  />
                </Box>
                <Box
                  sx={{
                    p: { xs: 3, md: 3.5 },
                    display: "flex",
                    flexDirection: "column",
                    gap: 1,
                    flex: 1,
                  }}
                >
                  <Typography variant="caption" color="text.secondary">
                    {c.tag}
                  </Typography>
                  <Box
                    sx={{
                      fontFamily: display,
                      fontWeight: 800,
                      fontSize:
                        c.layout === "big"
                          ? "clamp(2rem, 1.2rem + 2.5vw, 3.5rem)"
                          : "clamp(1.5rem, 1.2rem + 1.25vw, 2.25rem)",
                      lineHeight: 1.05,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {c.metric}{" "}
                    <Box
                      component="small"
                      sx={{
                        fontSize: "0.5em",
                        color: "text.secondary",
                        fontWeight: 700,
                      }}
                    >
                      {c.unit}
                    </Box>
                  </Box>
                  {c.title && <Typography variant="h3">{c.title}</Typography>}
                  <Typography variant="body2" color="text.secondary">
                    {c.text}
                  </Typography>
                </Box>
              </Box>
            </Reveal>
          );
        })}
      </Box>
    </Section>
  );
}
