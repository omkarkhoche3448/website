import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en" className="dark">
      <Head>
        {/* Google Search Console verification */}
        <meta name="google-site-verification" content="h7_nlbsKu8L-gciXsHO1EtMd_1TON18E7--xTxPL_Us" />

        {/* DNS Prefetch for faster resource loading */}
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="https://www.youtube.com" />

        {/* Preconnect for critical third-party origins */}
        <link rel="preconnect" href="https://fonts.googleapis.com" crossOrigin="" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />

        {/* Preload Poppins from Google Fonts for faster FCP */}
        <link
          rel="preload"
          as="style"
          href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,600&display=swap"
        />

        {/* Security Headers via meta tags */}
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
        <meta httpEquiv="X-Frame-Options" content="SAMEORIGIN" />
        <meta httpEquiv="X-XSS-Protection" content="1; mode=block" />
        <meta httpEquiv="Referrer-Policy" content="strict-origin-when-cross-origin" />

        {/* Additional SEO meta tags */}
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        {/* Custom script for sidebar behavior */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Custom sidebar behavior for better collapsible sections
              document.addEventListener('DOMContentLoaded', function() {
                // Wait for Nextra to initialize
                setTimeout(() => {
                  const menuItems = document.querySelectorAll('.nextra-menu .nextra-menu-item');

                  menuItems.forEach(item => {
                    // Make sure all menu items are clickable
                    item.style.cursor = 'pointer';

                    // Add click handler for sections without explicit subpages
                    const hasSubmenu = item.querySelector('.nextra-menu-submenu');
                    const isCollapsible = item.hasAttribute('data-collapsible');

                    if (!hasSubmenu && !isCollapsible) {
                      item.addEventListener('click', function(e) {
                        // Prevent default link behavior if it's a section header
                        if (e.target.closest('a') && e.target.closest('a').href.includes('#')) {
                          e.preventDefault();
                        }

                        // Toggle the section
                        const isExpanded = item.getAttribute('aria-expanded') === 'true';
                        item.setAttribute('aria-expanded', !isExpanded);

                        // Add visual feedback
                        item.classList.toggle('expanded', !isExpanded);
                      });
                    }
                  });

                  // Ensure proper arrow rotation
                  const arrows = document.querySelectorAll('.nextra-menu .nextra-menu-item svg');
                  arrows.forEach(arrow => {
                    const parent = arrow.closest('.nextra-menu-item');
                    if (parent) {
                      const isExpanded = parent.getAttribute('aria-expanded') === 'true';
                      arrow.style.transform = isExpanded ? 'rotate(90deg)' : 'rotate(0deg)';
                    }
                  });

                }, 100);
              });
            `,
          }}
        />
      </Head>
      <body>
        <script dangerouslySetInnerHTML={{ __html: `(function(){var t=localStorage.getItem('theme');document.documentElement.className=t||'dark'})()` }} />
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
