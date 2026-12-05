import { createFileRoute } from '@tanstack/react-router'

import { LegalPage } from '@/components/legal-page'

export const Route = createFileRoute('/terms')({
  head: () => ({ meta: [{ title: 'Terms of Use · Student Companion' }] }),
  component: Terms,
})

function Terms() {
  return (
    <LegalPage title="Terms of Use" updated="5 December 2026">
      <p>
        Welcome to Student Companion, a free online companion that helps South African
        university students find educational information, university resources, campus
        facilities and student opportunities in one place. By using the site you agree to these
        terms. If you don’t agree, please don’t use the site.
      </p>

      <h2>1. Free access, no registration</h2>
      <p>
        Student Companion is free to use and does not require you to create an account. We may
        change, pause or discontinue any feature at any time. The site may display third-party
        advertisements and sponsored links; these do not change the free access to the study tools.
      </p>

      <h2>2. Independent service — no affiliation</h2>
      <p>
        Student Companion is an independent project. It is <strong>not affiliated with,
        endorsed by or acting on behalf of</strong> any university, the National Student
        Financial Aid Scheme (NSFAS), the Department of Higher Education and Training or any
        other organisation mentioned on the site. University names are used only to identify
        institutions and help you find their public information.
      </p>

      <h2>3. Information is a guide, not official advice</h2>
      <p>
        We research and organise resources independently and try to keep them accurate, but
        links, dates, requirements and map data can change without notice. Always confirm
        important information — such as application deadlines, funding decisions, fees and exam
        dates — directly with the official source before acting on it.
      </p>

      <h2>4. Third-party content, advertising and links</h2>
      <ul>
        <li>Map data comes from OpenStreetMap contributors and may be incomplete or out of date.</li>
        <li>News headlines link to independent publishers, who are responsible for their own content.</li>
        <li>
          Advertisements and sponsored links are provided by third parties, including Adsterra.
          We do not control every destination or claim made by an advertiser. Use discretion and
          review the destination’s terms and privacy policy before sharing information or making
          a purchase.
        </li>
        <li>External websites have their own terms and privacy policies, which apply when you visit them.</li>
      </ul>

      <h2>5. CampusAI preview</h2>
      <p>
        CampusAI is a demonstration chat interface. The current version answers from a fixed set
        of replies and is not connected to a live AI model. Its answers are general guidance
        only and are not academic, financial, legal or medical advice. In an emergency, contact
        emergency services on 10111 or 112 from a mobile phone.
      </p>

      <h2>6. Acceptable use</h2>
      <p>
        Please use the site lawfully and don’t attempt to disrupt it, scrape it at a volume that
        affects other users, or misuse the third-party services it relies on.
      </p>

      <h2>7. Limitation of liability</h2>
      <p>
        To the extent permitted by South African law, Student Companion is provided “as is”
        without warranties, and we are not liable for losses arising from your use of, or
        reliance on, the site or linked third-party content.
      </p>

      <h2>8. Changes and governing law</h2>
      <p>
        We may update these terms from time to time; the date above shows the latest version.
        These terms are governed by the laws of the Republic of South Africa.
      </p>
    </LegalPage>
  )
}
