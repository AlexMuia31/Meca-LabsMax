// lib/services.ts
export const SERVICES = [
  {
    slug: "mobile-app-development",
    name: "Mobile App Development",
    title: "Mobile App Development Company | MecaLabs",
    description:
      "We design, build and maintain iOS and Android apps, from first sketch to launch and beyond.",
    h1: "Mobile app development for teams that ship",
    intro:
      "We build native-quality apps for iOS and Android using React Native and Flutter, so you ship one codebase without compromising on feel. Every app we deliver is fast, accessible and built to pass store review the first time — no wrapper-app shortcuts.\n\nOur mobile work covers the full lifecycle: clickable prototypes tested with real users, two-week sprint builds with a live demo every sprint, store submission, and monitoring after launch. One of our apps gives riders full remote control of a car's engine and dashboard during live trips — so we know what it takes to ship hardware-connected software that can't fail.\n\nAfter launch you get a 90-day support window and a monitoring plan, so version 1.1 arrives before your users even file the bug reports.",
  },
  {
    slug: "web-app-development",
    name: "Web App Development",
    title: "Web App Development Company | MecaLabs",
    description:
      "Fast, accessible web apps built with modern frameworks and run by the same team that designed them.",
    h1: "Web app development built to last",
    intro:
      "We build production web apps with Next.js, React and Node — the same stack this site runs on. That means server-rendered pages that load fast, score well on Core Web Vitals, and are easy for your team to extend long after we've handed over the keys.\n\nDesign and engineering sit in the same team here, so nothing gets lost between a Figma file and the final product. The people on your first call are the people writing the code, and you get a staging environment you can try at the end of every two-week sprint.\n\nFrom internal dashboards to customer-facing platforms handling payments and real-time data, we architect for the traffic you'll have in year three, not just launch week.",
  },
  {
    slug: "cloud-and-devops",
    name: "Cloud and DevOps",
    title: "Cloud & DevOps Services | MecaLabs",
    description:
      "Infrastructure that deploys itself, scales on demand, and doesn't wake anyone up at 3am.",
    h1: "Cloud infrastructure that stays out of your way",
    intro:
      "We set up CI/CD pipelines, containerized deployments and monitoring so your team ships with a merge, not a checklist. Infrastructure lives in code from day one — reviewable, repeatable, and easy to roll back when something goes wrong.\n\nWhether you're on AWS, GCP or Azure, we right-size your setup: autoscaling that handles launch-day spikes, logging that actually tells you what broke, and cost controls that keep your cloud bill predictable as you grow.\n\nWith engineering hubs across six time zones, someone is always watching the dashboards. Your on-call rotation stays quiet; ours doesn't.",
  },
  {
    slug: "ai-and-data",
    name: "AI and Data",
    title: "AI & Data Services | MecaLabs",
    description:
      "Applied AI features and data pipelines that turn your product's data into a competitive edge.",
    h1: "AI features grounded in your real data",
    intro:
      "We build AI features that ship inside real products — document intelligence, support assistants, recommendation and forecasting — wired into your existing stack rather than bolted on as a demo.\n\nThe work starts with your data: we audit what you have, build the pipelines to make it usable, and then apply the right model for the job — from fine-tuned open-source models to managed APIs — based on your accuracy, latency and cost constraints.\n\nEvery AI feature we ship comes with evaluation and monitoring, so you can measure whether it's actually helping users, not just impressing a demo audience.",
  },
  {
    slug: "blockchain-development",
    name: "Blockchain and Crypto",
    title: "Blockchain Development Company | MecaLabs",
    description:
      "Smart contracts, NFT platforms and Web3 products — audited, gas-efficient and built for real users, not just whitepapers.",
    h1: "Blockchain development from smart contracts to full products",
    intro:
      "We design, write and audit Solidity smart contracts and build the full product around them — wallets, marketplaces, dashboards and game mechanics. Our team has shipped production Web3 products, including CappedRange, an NFT gaming platform where players use their NFT assets to compete in 13-round heads-up poker tournaments on-chain.\n\nWe take security seriously because we have to: contracts are tested against reentrancy, overflow and access-control vulnerabilities before they touch mainnet, and we structure gas usage so interacting with your protocol doesn't price out your users. Whether it's an ERC-721/1155 collection, a staking or rewards contract, or tokenized payments, the on-chain logic is only half the job — the other half is an interface your non-crypto users can actually navigate.\n\nWe also build fiat-friendly on-ramps where the product calls for it. For Musa, a fintech platform, we integrated stablecoin funding alongside M-Pesa and bank transfers, so users can move between local currency and crypto without leaving the app.",
  },
  {
    slug: "design-and-ux",
    name: "Design and UX",
    title: "Design & UX Services | MecaLabs",
    description:
      "Research-backed product design that turns complex workflows into interfaces people genuinely enjoy using.",
    h1: "Design that makes complex products feel simple",
    intro:
      "Every engagement starts with understanding your users — their goals, constraints and the moments where your current product loses them. We turn that research into clickable prototypes you can put in front of real users before a line of production code is written.\n\nOur designers work in the same sprint cycle as our engineers, so nothing gets lost in translation between mockup and implementation. Typography, motion, accessibility and empty states all get the same attention as the hero screen.\n\nThe result is software that feels considered — the kind of product where users book, pay or finish a workflow in two minutes and don't need a manual to do it.",
  },
] as const;
