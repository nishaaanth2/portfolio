import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { FaReact } from "react-icons/fa";
import { LuGraduationCap } from "react-icons/lu";
import yosoku from "@/public/yosoku.png";
import pixnot from "@/public/pixnot.png";
import diostec from "@/public/diostec.png";
import unknown from "@/public/unknown.webp";
import wordanalytics from "@/public/wordanalytics.png";
import barrontechserve from "@/public/btsScreenshot.png";
import nftgdp from "@/public/NFTGDP_first_frame.jpg";
import aladdyn from "@/public/Aladdyn.jpeg";
import kittymagic from "@/public/km.png";
import wedlink from "@/public/wedlink.png";
import railwayRuleClarifier from "@/public/Railway Rule Clarifier AI.jpeg";

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const experiencesData = [
  {
    title: "Senior Fullstack Developer",
    location: "myGrape, Chennai",
    description:
      "Building MGScale, an IVF & cryogenic monitoring platform with real-time dashboards, alerting workflows, and event-driven telemetry ingestion on Azure (App Service, Event Hubs, Functions, Front Door, Key Vault, Application Insights).",
    icon: React.createElement(CgWorkAlt),
    date: "Feb 2026 – Present",
  },
  {
    title: "Senior Architect & Lead Developer",
    location: "ADRIG AI Technologies Pvt. Ltd, Chennai",
    description:
      "Architected Aladdyn, an AI business messaging SaaS (WhatsApp, Email, Instagram) with RAG pipelines and Node.js microservices. Built the Kitty Magic real-time chat microservice and the Railway Rule Clarifier AI platform. Managed infrastructure on AWS EC2, S3, Lambda, and Docker.",
    icon: React.createElement(CgWorkAlt),
    date: "Dec 2024 – Feb 2026",
  },
  {
    title: "Freelance Software Engineer",
    location: "Freelance / Independent",
    description:
      "Project Manager and Lead Developer for Barron Tech Serve's employee tracking platform. Built the Wedlink studio website and a serverless GPT-based OCR application on AWS Lambda and EC2 with Auth0.",
    icon: React.createElement(CgWorkAlt),
    date: "Nov 2023 – Feb 2026",
  },
  {
    title: "Full Stack Developer / Project Manager",
    location: "Orgware Tech, Chennai",
    description:
      "Led a stock price prediction platform as Project Manager and Lead Developer, building frontend and backend with React, Node.js, and MongoDB, and managing deployments and performance optimization.",
    icon: React.createElement(FaReact),
    date: "Aug 2022 – Nov 2023",
  },
  {
    title: "Full Stack Developer",
    location: "Guardian Link, Chennai",
    description:
      "Developed backend data pipelines for NFTGDP, a multi-chain NFT analytics platform, using Python, AWS Lambda, MongoDB, and Web3 data sources.",
    icon: React.createElement(FaReact),
    date: "Oct 2021 – Jul 2022",
  },
  {
    title: "Backend Developer",
    location: "AIOTY Labs, Chennai",
    description:
      "Built backend services for NFT LENS, a real-time multi-chain NFT scanner, with Flask REST APIs, MQTT data ingestion, and ML models for pattern analysis and anomaly detection.",
    icon: React.createElement(CgWorkAlt),
    date: "Oct 2020 – Sep 2021",
  },
  {
    title: "B.E Computer Science",
    location: "Jeppiaar Engineering College",
    description:
      "Bachelor's degree in Computer Science with 7.62 CGPA. Participated in hackathons, organized coding symposiums, conducted workshops, and managed coding club activities.",
    icon: React.createElement(LuGraduationCap),
    date: "2017 – 2021",
  },
  {
    title: "Higher Secondary (CBSE)",
    location: "Velammal Vidhyashram",
    description:
      "Completed Higher Secondary education with 66.4% marks.",
    icon: React.createElement(LuGraduationCap),
    date: "2017",
  },
] as const;

export const projectsData = [
  {
    title: "MGScale",
    description:
      "IVF & cryogenic monitoring platform for IVF and CGT facilities. Real-time dashboards for temperatures, liquid nitrogen levels, and device connectivity, with threshold alerting, audit trails, and maintenance reporting.",
    tags: ["Azure App Service", "Event Hubs", "Azure Functions", "Front Door", "Key Vault", "Application Insights", "Event-Driven", "Real-time Dashboards"],
    imageUrl: unknown,
  },
  {
    title: "Aladdyn",
    description:
      "AI-driven SaaS platform connecting AI agents to WhatsApp, Email, and Instagram. RAG pipelines for contextual real-time responses, webhook integrations, and message orchestration on scalable microservices.",
    tags: ["Vite", "Express.js", "Microservices", "PostgreSQL", "Prisma ORM", "Mail Server", "MCP", "RAG", "Microsoft Azure", "DevOps"],
    imageUrl: aladdyn,
    url: "https://aladdyn.io",
  },
  {
    title: "Kitty Magic",
    description:
      "Real-time chat microservice built with Socket.io, featuring event-driven messaging, message persistence, and concurrency handling optimized for high-traffic environments.",
    tags: ["Express.js", "Socket.io", "PostgreSQL", "Prisma"],
    imageUrl: kittymagic,
  },
  {
    title: "Barron Tech Serve",
    description:
      "Mobile employee tracking and management platform, delivered as Project Manager and Lead Developer. Admin dashboards, trip management modules, and live GPS tracking APIs.",
    tags: [ "Android", "Real-time Tracking", "GPS", "Admin Panel", "Express.js", "MongoDB"],
    imageUrl: barrontechserve,
  },
  {
    title: "Stock Price Prediction Web",
    description:
      "Predictive analytics platform with personalized stock recommendations. Led as Project Manager and Lead Developer, owning deployment, production releases, and performance optimization.",
    tags: ["React", "Tailwind", "Express", "MongoDB", "AWS EC2", "Vercel"],
    imageUrl: yosoku,
  },
  {
    title: "Wedlink",
    description:
      "High-performance marketing website for a boutique wedding design studio, with responsive layouts, smooth animations, and SEO improvements.",
    tags: ["Next.js", "TailwindCSS", "lenis"],
    imageUrl: wedlink,
  },
  {
    title: "Railway Rule Clarifier AI",
    description:
      "AI-powered Southern Railway rulebook platform with OCR-based document ingestion, RAG-based retrieval and Q&A for accurate rule interpretation, and full-text search over PostgreSQL.",
    tags: ["Next.js", "PostgreSQL", "Tesseract OCR", "RAG", "Full-Text Search"],
    imageUrl: railwayRuleClarifier,
  },
  {
    title: "NFTGDP",
    description:
      "Backend data pipelines for multi-chain NFT analytics, with serverless processing and Web3 data source integration for NFT indexing.",
    tags: ["Python", "AWS Lambda", "MongoDB", "Web3"],
    imageUrl: nftgdp,
  },
  {
    title: "AI OCR Service",
    description:
      "Serverless OCR and document analysis app using GPT-based extraction, asynchronous processing on AWS Lambda, Auth0 authentication, and API-driven ingestion on EC2.",
    tags: ["Next.js", "Auth0", "AWS Lambda", "AWS EC2"],
    imageUrl: unknown,
  },
  {
    title: "NFT LENS",
    description:
      "Real-time NFT monitoring backend across multiple blockchains, with Flask REST APIs, MQTT ingestion, and ML models for pattern analysis and anomaly detection.",
    tags: ["Flask", "MQTT", "ML model"],
    imageUrl: unknown,
  },
] as const;

export const skillsData = [
  "Next.js",
  "React.js",
  "TailwindCSS",
  "ShadCN UI",
  "Node.js",
  "Express.js",
  "Python",
  "Flask",
  "FastAPI",
  "REST APIs",
  "WebSockets",
  "PostgreSQL",
  "MongoDB",
  "Prisma ORM",
  "AWS EC2",
  "AWS S3",
  "AWS Lambda",
  "Docker",
  "CI/CD",
  "Linux",
  "RAG",
  "OCR",
  "MCP",
  "Socket.io",
  "MQTT",
] as const;
