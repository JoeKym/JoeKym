import { bySlug, site } from '../../data/site'

export const SITE_URL = site.url

export function canonicalFor(pathname: string): string {
  return `${SITE_URL}${pathname === '/' ? '/' : pathname}`
}

const home = {
  title: 'Joe Kym — Full-Stack Developer & Creative Technologist',
  description:
    'Joe Kym is a full-stack developer and creative technologist in Nairobi, founder of JoeKym Labs. Editorial websites, storefronts and full-stack products.',
}

export function metaFor(pathname: string): { title: string; description: string } {
  if (pathname.startsWith('/work/')) {
    const project = bySlug(pathname.slice('/work/'.length))
    if (project) return { title: `${project.title} — Joe Kym`, description: project.summary }
  }

  switch (pathname) {
    case '/work':
      return {
        title: 'Work — Joe Kym',
        description:
          'Case studies and live sites from Joe Kym: storefronts, discovery platforms, learning products, task automation and creative 3D work.',
      }
    case '/about':
      return {
        title: 'About — Joe Kym',
        description:
          'Full-stack developer and designer in Nairobi, founder of JoeKym Labs, working across client storefronts, products and the web in between.',
      }
    case '/contact':
      return {
        title: 'Contact — Joe Kym',
        description:
          'Start a project with Joe Kym: a website, storefront or full-stack product. Send a brief by email or WhatsApp, or book a call.',
      }
    case '/support':
      return {
        title: 'Support — Joe Kym',
        description:
          'Support for a live Joe Kym or JoeKym Labs project. Send the URL and what you expected to happen, and I will take a look.',
      }
    case '/privacy':
      return {
        title: 'Privacy policy — Joe Kym',
        description:
          'How this portfolio handles data: what the project brief form sends by email through EmailJS, what is stored, hosting and your choices.',
      }
    case '/terms':
      return {
        title: 'Terms of use — Joe Kym',
        description:
          'Terms for using the Joe Kym portfolio: content and IP, project enquiries, acceptable use, third-party links, disclaimers and governing law.',
      }
    default:
      return home
  }
}
