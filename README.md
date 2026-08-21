# Forge

Forge is an open source coding workspace prototype with a liquid glass interface for working with repositories, code, terminal output, and an AI coding agent.

## Features

- Responsive liquid glass workspace
- Repository and file tree views
- Code editor surface with line numbers
- Integrated terminal panel
- AI agent drawer on mobile and desktop
- Model settings for Groq, Mistral, SambaNova, Cerebras, Cohere, and Google Gemini
- Black-and-white visual system with smooth transitions
- Mobile-friendly layout

## Getting started

Install dependencies with your preferred package manager, then start the development server:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production build

```bash
pnpm build
pnpm start
```

## Current status

This repository currently contains the polished frontend prototype. Repository OAuth, secure provider-key storage, model routing, agent execution, commits, and pushes are planned backend capabilities rather than active integrations in this version.

## License

This project is open source. Add the license that best fits your distribution goals before publishing a release.
