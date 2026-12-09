import React, { useEffect } from 'react';

interface SEOProps {
  title: string;
  description: string;
  pathname: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  ogSiteName?: string;
  twitterCard?: 'summary' | 'summary_large_image';
  jsonLd?: Record<string, unknown>;
  noIndex?: boolean;
}

const BASE_URL = 'https://nexora-community-0308.vercel.app';
const DEFAULT_OG_IMAGE = '/assets/uploads/logo.png';
const SITE_NAME = 'Nexora — Student Community';

export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  pathname,
  ogType = 'website',
  ogImage = DEFAULT_OG_IMAGE,
  ogSiteName = SITE_NAME,
  twitterCard = 'summary_large_image',
  jsonLd,
  noIndex = false,
}) => {
  const fullUrl = `${BASE_URL}${pathname}`;
  const ogImageUrl = ogImage.startsWith('http') ? ogImage : `${BASE_URL}${ogImage}`;

  useEffect(() => {
    // Update document title
    document.title = title;

    // Update or create meta tags
    const updateMeta = (name: string, content: string, attr: 'name' | 'property' = 'name') => {
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    updateMeta('description', description);
    updateMeta('robots', noIndex ? 'noindex,nofollow' : 'index,follow');

    // Open Graph
    updateMeta('og:title', title, 'property');
    updateMeta('og:description', description, 'property');
    updateMeta('og:type', ogType, 'property');
    updateMeta('og:url', fullUrl, 'property');
    updateMeta('og:image', ogImageUrl, 'property');
    updateMeta('og:site_name', ogSiteName, 'property');

    // Twitter
    updateMeta('twitter:card', twitterCard, 'name');
    updateMeta('twitter:title', title, 'name');
    updateMeta('twitter:description', description, 'name');
    updateMeta('twitter:image', ogImageUrl, 'name');

    // Canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', fullUrl);

    // JSON-LD
    if (jsonLd) {
      const existing = document.getElementById('nexora-seo-ld-json');
      if (existing) existing.remove();
      const script = document.createElement('script');
      script.id = 'nexora-seo-ld-json';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }

    return () => {
      // Cleanup JSON-LD on unmount
      const ldJson = document.getElementById('nexora-seo-ld-json');
      if (ldJson) ldJson.remove();
    };
  }, [title, description, pathname, ogType, ogImageUrl, ogSiteName, twitterCard, jsonLd, noIndex, fullUrl]);

  return null;
};
