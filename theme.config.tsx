import React from 'react'
import { DocsThemeConfig } from 'nextra-theme-docs'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/router'

const config: DocsThemeConfig = {
  logo: (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <Image src="/ants-cropped.png" alt="ANTS Platform" width={32} height={32} className="dark:hidden" />
      <Image src="/Ants-Dark.png" alt="ANTS Platform" width={32} height={32} className="hidden dark:block" />
      <span style={{ fontWeight: 700, fontSize: '1.125rem' }}>ANTS Platform Docs</span>
    </div>
  ),
  project: {
    link: 'https://github.com/ants-platform',
  },
  chat: {
    link: 'https://discord.gg/buKTxBPF',
  },
  docsRepositoryBase: 'https://github.com/sachinms27/agentic-ants-website/tree/main',
  footer: {
    component: (
      <footer className="bg-background border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Footer Content */}
          <div className="py-12 md:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
              {/* Brand Section */}
              <div className="lg:col-span-5 space-y-4 md:space-y-6">
                {/* Logo */}
                <div className="flex items-center gap-3">
                  <Image src="/ants-cropped.png" alt="ANTS Platform" width={48} height={48} className="dark:hidden" />
                  <Image src="/Ants-Dark.png" alt="ANTS Platform" width={48} height={48} className="hidden dark:block" />
                  <span className="text-lg md:text-xl font-bold text-foreground">
                    ANTS Platform
                  </span>
                </div>

                {/* Description */}
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-md">
                  ANTS Platform — AI Native Tracking & Safeguards. Runtime control for AI agents with security, governance, observability, and compliance built in.
                </p>

                {/* Social Links */}
                <div className="flex flex-row items-center gap-3 md:gap-4">
                  <a href="https://x.com/AgenticAntsAi" target="_blank" rel="noopener noreferrer" className="opacity-60 hover:opacity-100 transition-opacity" aria-label="X (Twitter)">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
                    </svg>
                  </a>
                  <a href="https://github.com/ants-platform" target="_blank" rel="noopener noreferrer" className="opacity-60 hover:opacity-100 transition-opacity" aria-label="GitHub">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                  </a>
                  <a href="https://www.linkedin.com/company/agentic-ants/" target="_blank" rel="noopener noreferrer" className="opacity-60 hover:opacity-100 transition-opacity" aria-label="LinkedIn">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                  <a href="https://www.youtube.com/@AgenticAnts101" target="_blank" rel="noopener noreferrer" className="opacity-60 hover:opacity-100 transition-opacity" aria-label="YouTube">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                  </a>
                  <a href="https://discord.com/channels/1409972156770685172/1417965502030155818" target="_blank" rel="noopener noreferrer" className="opacity-60 hover:opacity-100 transition-opacity" aria-label="Discord">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
                    </svg>
                  </a>
                </div>
              </div>

              {/* Navigation Sections */}
              <div className="lg:col-span-7 mt-8 lg:mt-0">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-6 md:gap-8 lg:gap-12">
                  {/* Solutions */}
                  <div className="space-y-3 md:space-y-4">
                    <h3 className="text-sm md:text-base font-bold text-foreground">Solutions</h3>
                    <ul className="space-y-2 md:space-y-3">
                      <li><Link href="/#pillars" className="text-xs md:text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 block">AI Agent Cost (FinOps)</Link></li>
                      <li><Link href="/#pillars" className="text-xs md:text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 block">AI Agent Resilient (SRE)</Link></li>
                      <li><Link href="/#pillars" className="text-xs md:text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 block">AI Governance</Link></li>
                      <li><Link href="/#features" className="text-xs md:text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 block">Platform Features</Link></li>
                    </ul>
                  </div>

                  {/* Company */}
                  <div className="space-y-3 md:space-y-4">
                    <h3 className="text-sm md:text-base font-bold text-foreground">Company</h3>
                    <ul className="space-y-2 md:space-y-3">
                      <li><Link href="/#contact" className="text-xs md:text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 block">Contact</Link></li>
                    </ul>
                  </div>

                  {/* Resources */}
                  <div className="space-y-3 md:space-y-4">
                    <h3 className="text-sm md:text-base font-bold text-foreground">Resources</h3>
                    <ul className="space-y-2 md:space-y-3">
                      <li><Link href="/docs" className="text-xs md:text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 block">Documentation</Link></li>
                      <li><a href="https://medium.com/@agenticants" target="_blank" rel="noopener noreferrer" className="text-xs md:text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 block">Blog</a></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-border py-6 md:py-8">
            <p className="text-sm text-muted-foreground text-center">
              © {new Date().getFullYear()} ANTS Platform. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    ),
  },
  useNextSeoProps() {
    const { asPath } = useRouter()

    return {
      titleTemplate: '%s – ANTS Platform Documentation',
      description: 'ANTS Platform Docs — AI Security, Governance & Observability for AI Agents',
      canonical: `https://agenticants.ai${asPath}`,
      openGraph: {
        type: 'website',
        locale: 'en_US',
        url: `https://agenticants.ai${asPath}`,
        siteName: 'ANTS Platform Documentation',
        images: [
          {
            url: 'https://agenticants.ai/Ants-Dark.png',
            width: 1024,
            height: 1024,
            alt: 'Guardian AI: The Security, Governance, and Observability Platform for AI Agents',
          },
        ],
      },
      twitter: {
        cardType: 'summary_large_image',
        site: '@ANTSPlatform',
        handle: '@ANTSPlatform',
      },
      additionalLinkTags: [
        {
          rel: 'canonical',
          href: `https://agenticants.ai${asPath}`,
        },
      ],
    }
  },
  head: (
    <>
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta property="og:title" content="ANTS Platform Documentation" />
      <meta property="og:description" content="ANTS Platform Docs — AI Security, Governance & Observability for AI Agents" />
      <link rel="icon" type="image/png" href="/ants-cropped.png" />
      <link rel="icon" type="image/x-icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      <link rel="manifest" href="/manifest.json" />
    </>
  ),
  primaryHue: 250, // Purple to match main site
  primarySaturation: 60,
  darkMode: true,
  nextThemes: {
    defaultTheme: 'system',
  },
  sidebar: {
    defaultMenuCollapseLevel: 1,
    toggleButton: true,
    autoCollapse: true,
  },
  toc: {
    backToTop: true,
  },
  editLink: {
    component: null,
  },
  feedback: {
    content: null,
  },
  navigation: {
    prev: true,
    next: true,
  },
  search: {
    placeholder: 'Search documentation...',
    emptyResult: (
      <div style={{ padding: '1rem', textAlign: 'center', color: '#666' }}>
        No results found. Try different keywords.
      </div>
    ),
    loading: 'Loading...',
    error: 'Failed to load search index',
  },
}

export default config

