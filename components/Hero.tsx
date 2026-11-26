import Image from "next/image";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import CheckRounded from "@mui/icons-material/CheckRounded";
import { display } from "@/lib/fonts";

const STATS = [
  ["40", "clinics on one booking app"],
  ["12", "countries on one fleet platform"],
  ["6", "delivery hubs worldwide"],
];

export default function Hero() {
  return (
    <>
      <Box sx={{ pt: { xs: 6, md: 12 }, pb: { xs: 4, md: 6 } }}>
        <Container
          maxWidth="lg"
          sx={{
            display: "grid",
            gridTemplateColumns: { md: "1.05fr 1fr" },
            gap: { xs: 5, md: 8 },
            alignItems: "center",
          }}
        >
          <div>
            <Typography variant="h1" sx={{ mb: 3 }}>
              We design and build apps people{" "}
              <Box
                component="em"
                sx={{ fontStyle: "normal", color: "primary.main" }}
              >
                love
              </Box>{" "}
              to use.
            </Typography>
            <Typography color="text.secondary" sx={{ maxWidth: "54ch", mb: 4 }}>
              MecaLabs is a US-based product studio. We take mobile and web apps
              from first sketch to launch, then keep them running, with
              engineers on four continents so your project keeps moving around
              the clock.
            </Typography>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1.5}
              sx={{ alignItems: { xs: "flex-start", sm: "center" }, mb: 3 }}
            >
              <Button
                href="#contact"
                variant="contained"
                size="large"
                endIcon={<ArrowForwardRounded />}
              >
                Book a 15-minute call
              </Button>
              <Button href="#work" variant="outlined" size="large">
                See our work
              </Button>
            </Stack>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={{ xs: 1, sm: 3 }}
              sx={{ color: "text.secondary", typography: "caption" }}
            >
              {[
                "Reply from an engineer in 1 business day",
                "You own 100% of the code",
              ].map((t) => (
                <Box
                  key={t}
                  sx={{ display: "flex", alignItems: "center", gap: 0.75 }}
                >
                  <CheckRounded sx={{ fontSize: 16, color: "primary.main" }} />{" "}
                  {t}
                </Box>
              ))}
            </Stack>
          </div>
          <Box
            sx={{
              position: "relative",
              borderRadius: "32px",
              overflow: "hidden",
              border: "1px solid",
              borderColor: "divider",
              aspectRatio: "3 / 2.4",
              boxShadow: "0 20px 40px -20px rgba(0,0,0,.6)",
            }}
          >
            <Image
              src="/assets/hero-blue.webp"
              alt="A dark-mode mobile app and analytics dashboard on a phone and laptop"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 50vw"
              style={{ objectFit: "cover", objectPosition: "70% 50%" }}
            />
          </Box>
        </Container>
      </Box>
      <Box
        sx={{
          borderBlock: "1px solid",
          borderColor: "divider",
          py: { xs: 4, md: 5 },
        }}
      >
        <Container
          maxWidth="lg"
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            gap: 4,
            alignItems: { md: "center" },
          }}
        >
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ maxWidth: "30ch" }}
          >
            Trusted by teams in healthcare, logistics, fintech and enterprise.
          </Typography>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr 1fr", sm: "repeat(3, auto)" },
              gap: { xs: 3, sm: 7 },
            }}
          >
            {STATS.map(([n, l]) => (
              <div key={n}>
                <Box
                  component="strong"
                  sx={{
                    display: "block",
                    fontFamily: display,
                    fontWeight: 800,
                    fontSize: "clamp(1.5rem, 1.2rem + 1.25vw, 2.25rem)",
                    lineHeight: 1.1,
                  }}
                >
                  {n}
                </Box>
                <Typography variant="caption" color="text.secondary">
                  {l}
                </Typography>
              </div>
            ))}
          </Box>
        </Container>
      </Box>
    </>
  );
}
