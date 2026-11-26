import Box from "@mui/material/Box";
import { M_PATH } from "./logoPath";
import { display } from "@/lib/fonts";

export function LogoMark({ size = 24 }: { size?: number }) {
  return (
    <Box
      component="svg"
      viewBox="-1 -1 408 253"
      aria-hidden
      sx={{
        height: size,
        width: size * 1.6,
        color: "primary.main",
        flex: "none",
      }}
    >
      <path fill="currentColor" d={M_PATH} />
    </Box>
  );
}

export default function Logo() {
  return (
    <Box
      component="a"
      href="#"
      aria-label="MecaLabs home"
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.2,
        textDecoration: "none",
        color: "text.primary",
        fontFamily: display,
        fontWeight: 800,
        fontSize: "1.35rem",
        letterSpacing: "-0.02em",
      }}
    >
      <LogoMark />
      MecaLabs
    </Box>
  );
}
