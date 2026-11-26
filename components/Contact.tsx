"use client";
import { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Link from "@mui/material/Link";
import TextField from "@mui/material/TextField";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import CheckCircleRounded from "@mui/icons-material/CheckCircleRounded";
import { Eyebrow, Section } from "./ui";
import { BUDGETS, CONTACT_EMAIL, PREFILL_EVENT, type Prefill } from "@/lib/faq";

export default function Contact() {
  const [v, setV] = useState({ name: "", email: "", message: "" });
  const [budget, setBudget] = useState<string | null>(null);
  const [err, setErr] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const companyRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<Prefill>).detail;
      setSent(false);
      setV((p) => ({
        name: d.name ?? p.name,
        email: d.email ?? p.email,
        message: d.message ?? p.message,
      }));
      if (d.budget && BUDGETS.includes(d.budget)) setBudget(d.budget);
    };
    window.addEventListener(PREFILL_EVENT, on);
    return () => window.removeEventListener(PREFILL_EVENT, on);
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const n: Record<string, string> = {};
    if (!v.name.trim()) n.name = "Please add your name.";
    if (!/^\S+@\S+\.\S+$/.test(v.email))
      n.email = "Please enter a valid email.";
    if (!v.message.trim()) n.message = "A short description is plenty.";
    setErr(n);
    if (Object.keys(n).length) return;

    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...v,
          budget: budget ?? "",
          company: companyRef.current?.value ?? "",
        }),
      });
      if (!res.ok) throw new Error();
      setSent(true);
      setErr({});
    } catch {
      setErr({
        message: "Could not send. Please try again or email us directly.",
      });
    } finally {
      setSending(false);
    }
  };

  const field = (k: keyof typeof v) => ({
    value: v[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
      setV({ ...v, [k]: e.target.value }),
    error: !!err[k],
    helperText: err[k] || " ",
  });

  return (
    <Section id="contact" tight>
      <Box
        sx={{
          bgcolor: "background.paper",
          border: "1px solid",
          borderColor: "divider",
          borderRadius: "32px",
          p: { xs: 3, sm: 5, md: 8 },
          display: "grid",
          gridTemplateColumns: { md: "1fr 1.1fr" },
          gap: { xs: 5, md: 8 },
        }}
      >
        <div>
          <Eyebrow>Start a project</Eyebrow>
          <Typography variant="h2" sx={{ mb: 2.5 }}>
            Tell us what you want to build
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 4 }}>
            An engineer, not a salesperson, will reply within one business day
            with questions and a rough plan.
          </Typography>
          <Button variant="outlined" href="#contact" sx={{ mb: 4 }}>
            Or book a 15-minute call
          </Button>
          <Link
            href={`mailto:${CONTACT_EMAIL}`}
            sx={{
              display: "block",
              fontWeight: 700,
              color: "accentText",
              mb: 1,
            }}
          >
            {CONTACT_EMAIL}
          </Link>
          <Typography variant="body2" color="text.secondary">
            Headquartered in Delaware, USA
          </Typography>
        </div>
        {sent ? (
          <Box
            sx={{
              display: "grid",
              placeItems: "center",
              textAlign: "center",
              gap: 1.5,
              p: 4,
              borderRadius: "24px",
              bgcolor: "accentSoft",
            }}
            role="status"
          >
            <CheckCircleRounded sx={{ fontSize: 48, color: "primary.main" }} />
            <Typography variant="h3">
              Thanks, {v.name.split(" ")[0]}. We&apos;ve got it.
            </Typography>
            <Typography variant="body2" color="text.secondary">
              An engineer will reply to {v.email} within one business day.
            </Typography>
            <Button
              variant="outlined"
              onClick={() => {
                setSent(false);
                setV({ name: "", email: "", message: "" });
                setBudget(null);
                setTimeout(() => nameRef.current?.focus(), 0);
              }}
            >
              Send another
            </Button>
          </Box>
        ) : (
          <Box
            component="form"
            noValidate
            onSubmit={submit}
            sx={{ display: "grid", gap: 1 }}
          >
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { sm: "1fr 1fr" },
                gap: 2,
              }}
            >
              <TextField
                inputRef={companyRef}
                label="Company"
                autoComplete="off"
                tabIndex={-1}
                sx={{
                  position: "absolute",
                  left: "-9999px",
                  opacity: 0,
                  height: 0,
                  pointerEvents: "none",
                }}
              />
              <TextField
                label="Your name"
                autoComplete="name"
                inputRef={nameRef}
                {...field("name")}
              />
              <TextField
                label="Work email"
                type="email"
                autoComplete="email"
                {...field("email")}
              />
            </Box>
            <TextField
              label="What do you want to build?"
              placeholder="A short description is plenty to start."
              multiline
              minRows={4}
              {...field("message")}
            />
            <Typography
              variant="caption"
              sx={{ fontWeight: 700 }}
              id="budget-label"
            >
              Rough budget
            </Typography>
            <ToggleButtonGroup
              exclusive
              value={budget}
              onChange={(_, b) => setBudget(b)}
              aria-labelledby="budget-label"
              sx={{
                flexWrap: "wrap",
                gap: 1,
                mb: 2,
                "& .MuiToggleButtonGroup-grouped": {
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: "999px !important",
                  m: 0,
                  px: 2,
                  py: 0.75,
                  textTransform: "none",
                  fontWeight: 500,
                  color: "text.primary",
                  bgcolor: "background.default",
                },
                "& .Mui-selected, & .Mui-selected:hover": {
                  bgcolor: "primary.main !important",
                  color: "primary.contrastText !important",
                  borderColor: "primary.main",
                },
              }}
            >
              {BUDGETS.map((b) => (
                <ToggleButton key={b} value={b} size="small">
                  {b}
                </ToggleButton>
              ))}
            </ToggleButtonGroup>
            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              disabled={sending}
            >
              {sending ? "Sending…" : "Send project details"}
            </Button>
          </Box>
        )}
      </Box>
    </Section>
  );
}
