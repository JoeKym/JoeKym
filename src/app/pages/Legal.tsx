import { site } from '../../data/site'
import { Lines, Reveal } from '../components/motion'

type Section = { heading: string; body: string[] }

const anchor = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, '-')

function LegalPage({ title, updated, intro, sections }: { title: string; updated: string; intro: string; sections: Section[] }) {
  return (
    <article className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-8">
      <p className="text-[12px] text-faint">Legal</p>
      <Lines as="h1" className="mt-3 font-display text-[clamp(38px,5.5vw,76px)]" lines={[title]} />
      <p className="mt-6 text-[13px] text-faint">Last updated {updated}</p>
      <p className="mt-8 max-w-2xl text-pretty text-[16px] leading-relaxed text-muted">{intro}</p>

      <div className="mt-12 grid gap-10 border-t border-line pt-10 lg:grid-cols-[240px_1fr] lg:gap-20">
        <nav aria-label="On this page" className="hidden lg:block">
          <p className="text-[12px] text-faint">On this page</p>
          <ul className="mt-3 flex flex-col gap-2 text-[13px]">
            {sections.map((section) => (
              <li key={section.heading}>
                <a href={`#${anchor(section.heading)}`} className="text-muted transition-colors hover:text-fg">
                  {section.heading}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="max-w-2xl">
          {sections.map((section) => (
            <Reveal key={section.heading} className="border-b border-line py-6 first:pt-0">
              <h2 id={anchor(section.heading)} className="scroll-mt-24 text-[18px] font-medium">
                {section.heading}
              </h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-pretty text-[15px] leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
            </Reveal>
          ))}
          <p className="mt-8 text-[14px] text-muted">
            Questions about this page?{' '}
            <a href={`mailto:${site.email}`} className="link-draw text-fg">
              Email {site.email}
            </a>
            .
          </p>
        </div>
      </div>
    </article>
  )
}

export function Privacy() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="30 November 2026"
      intro="What this site collects, what happens to a project brief, and the choices you have over the data you send."
      sections={[
        {
          heading: 'Who is responsible',
          body: [
            `Joe Kym (JoeKym Labs), Nairobi, Kenya, is the data controller for this site. For any privacy question or request, email ${site.email}.`,
          ],
        },
        {
          heading: 'Overview',
          body: [
            'This portfolio has no accounts, no advertising, no analytics and no tracking cookies. The only personal data the site asks you to provide is the project brief described below. Like any website, it also receives technical request data when it loads a page.',
            'One functional value is stored in your browser: a session flag that stops the intro animation replaying in the same tab. It contains no personal data and is cleared when you close the tab.',
          ],
        },
        {
          heading: 'The project brief form',
          body: [
            'The homepage form collects three personal-data fields: your name, email address and message. When you submit it, the site sends them to my inbox at mail.jkyme@gmail.com. It does not ask for a phone number, company, budget, attachment or account.',
            'The form also contains a hidden anti-spam field that visitors do not see or fill in. My server reads it only to reject automated submissions. If it contains a value, the request is discarded before EmailJS is called; the field is never sent to EmailJS.',
            'The request also carries ordinary technical data: your IP address, browser identification, the requested URL and the time of the request. Cloudflare processes this to deliver the request and protect the site.',
            'My server code reads those three fields. To stop the public form being used to flood my inbox, it also reads the connecting IP address, hashes it with SHA-256, and uses the hash for a short-lived rate limit. It does not log the IP address or the content of your brief.',
            'I use the brief only to reply and discuss the project. I do not add you to a mailing list or use it for advertising.',
          ],
        },
        {
          heading: 'How the brief is sent',
          body: [
            'The form posts to this site’s own server route, which checks the fields and then calls EmailJS, an email delivery service, at api.emailjs.com. That request contains your name, email address and message, your email again as the reply-to value, and the EmailJS identifiers and credentials needed to send it.',
            'The site does not add your IP address to that request. The recipient address is stored in the EmailJS template, not sent by the form.',
            'Your address is set as the reply-to value, so replying to the email reaches you. EmailJS sends the message through the email service connected to my account (Gmail), which delivers it to my inbox.',
          ],
        },
        {
          heading: 'What is stored',
          body: [
            'This site has no database of submissions, no file store and no CRM, and does not save your name, email or message. Once EmailJS accepts it, no copy of your brief remains in this site’s storage.',
            'For rate limiting, a small database keeps the SHA-256 hash of the connecting IP address, the start of the current 10-minute window and a count of attempts. It holds no name, email address or message. Rate-limit rows older than a day are cleared periodically.',
            'The copies that remain are the email in my Gmail inbox and EmailJS’s history of the request. Gmail keeps the email until I delete it. EmailJS’s dashboard history can include the template variables you submitted and the delivery status; it is kept for 7 days on the free plan or 30 days on paid plans, and can be turned off in the template settings.',
            'When I delete an email, Gmail moves it to Trash, where it can remain for up to 30 days before permanent deletion. Google says deleted data can remain in its encrypted backup storage for up to six months. EmailJS’s and Google’s privacy policies govern those copies.',
            'I delete enquiries that do not lead to work once I no longer need them. If we work together, I keep the correspondence for the project and for any period Kenyan law requires for tax, accounting or contract records.',
            'EmailJS (EmailJS Pte Ltd) and Google (Gmail) operate internationally, so your details may be processed outside Kenya.',
          ],
        },
        {
          heading: 'When you contact me directly',
          body: [
            'If you email, message or call, I receive the details you give me and use them to reply and manage the conversation. I do not sell them or add you to a mailing list.',
            'I keep that correspondence only as long as it is useful for the conversation or the work, subject to any legal retention period.',
            'Booking a call through Calendly shares the details you enter with Calendly and with me, under Calendly’s own privacy policy. Messaging me on WhatsApp also shares your phone number and message with WhatsApp (Meta), under WhatsApp’s privacy policy.',
          ],
        },
        {
          heading: 'Hosting and logs',
          body: [
            'This site runs on Cloudflare Workers and is served from Cloudflare’s network. Cloudflare processes technical request data (IP address, browser identification, requested URL and time) to deliver pages and protect the service, and keeps operational logs under its own privacy policy. No analytics product is connected to this site.',
            'Cloudflare, Inc. operates internationally, so this technical data may be processed outside Kenya.',
          ],
        },
        {
          heading: 'Links to other sites',
          body: [
            'Links to live projects, social profiles and Calendly are ordinary links. Nothing from those sites loads until you follow one; after that, their own privacy policies apply.',
          ],
        },
        {
          heading: 'Your rights',
          body: [
            `Under Kenya’s Data Protection Act 2019 you can ask to be informed about how your data is used, access it, correct false or misleading data, delete it, object to processing, restrict processing, or receive it in a portable format. Email ${site.email} and I will respond within the period the Act allows.`,
            'I may keep records where the law requires it. You can also complain to the Office of the Data Protection Commissioner at odpc.go.ke.',
          ],
        },
        {
          heading: 'Changes',
          body: ['If this policy changes, the date at the top changes with it.'],
        },
      ]}
    />
  )
}

export function Terms() {
  return (
    <LegalPage
      title="Terms of use"
      updated="30 November 2026"
      intro="The rules for using this portfolio site. Client work is covered by a separate agreement, not these terms."
      sections={[
        {
          heading: 'Overview',
          body: ['These terms cover your use of this portfolio site. They are not the terms for client work: a project is governed by a separate written agreement, and nothing here becomes part of that agreement.'],
        },
        {
          heading: 'Content and intellectual property',
          body: [
            'The design, written content and original code I wrote for this site are mine. Third-party libraries remain under their own licences. Project names, logos and screenshots belong to their respective owners and are shown to describe work.',
            'You may link to the site and quote brief excerpts with attribution and a link. Any other copying, republication or commercial use needs my written permission, except where the law allows it.',
          ],
        },
        {
          heading: 'No offer or quote',
          body: ['Service descriptions, case studies and timelines are information, not an offer. Nothing on this site is a binding quote or a promise that I am available. A project starts only under a separate written agreement.'],
        },
        {
          heading: 'Acceptable use',
          body: ['Do not try to break, overload or scrape this site, or use its form or contact channels to send spam, unlawful or abusive content. Do not submit another person’s details without their permission.'],
        },
        {
          heading: 'Third-party links',
          body: ['Live projects, social profiles and booking links lead to sites I do not control. Their content, availability, terms and privacy practices are theirs, not mine.'],
        },
        {
          heading: 'Case studies',
          body: ['Case studies describe work as it was at the time of writing. Live products change, and third-party services or data may later be unavailable. Any figures or outcomes describe that project and are not a prediction of similar results.'],
        },
        {
          heading: 'Disclaimer',
          body: ['To the extent permitted by law, this site is provided as is. I try to keep it accurate and available, but I do not warrant that it will be uninterrupted or error-free, or that its information is complete or current.'],
        },
        {
          heading: 'Liability',
          body: ['To the extent permitted by Kenyan law, I am not liable for indirect or consequential loss, or for loss arising from reliance on general information on this site. Nothing in these terms excludes or limits liability that cannot lawfully be excluded, including liability for fraud, wilful misconduct, or death or personal injury caused by negligence.'],
        },
        {
          heading: 'Governing law',
          body: ['These terms are governed by the laws of Kenya, and the Kenyan courts have non-exclusive jurisdiction over disputes about them.'],
        },
        {
          heading: 'Changes',
          body: ['I may update these terms; the date at the top shows the current version. Changes apply from when they are posted.'],
        },
      ]}
    />
  )
}
