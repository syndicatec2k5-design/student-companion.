import { createFileRoute } from '@tanstack/react-router'

import { LegalPage } from '@/components/legal-page'

export const Route = createFileRoute('/privacy')({
  head: () => ({ meta: [{ title: 'Privacy Policy · Student Companion' }] }),
  component: Privacy,
})

function Privacy() {
  return (
    <LegalPage title="Privacy Policy" updated="3 December 2026">
      <p>
        Student Companion is built to work without collecting personal information. This policy
        explains what little data is involved and how it is handled, in line with the Protection
        of Personal Information Act (POPIA).
      </p>

      <h2>What we don’t collect</h2>
      <p>
        There is no registration, login or student profile. We don’t ask for your name, student
        number, ID number or contact details, and we don’t sell or share personal information.
      </p>

      <h2>What stays on your device</h2>
      <ul>
        <li>
          <strong>Your university choice</strong> and the <strong>resources you save</strong>{' '}
          are stored in your browser’s local storage so the dashboard can remember them. They
          are never sent to our servers. Clear your browser data to remove them at any time.
        </li>
        <li>
          <strong>CampusAI preview</strong> messages are processed in your browser only and
          disappear when you leave the page.
        </li>
      </ul>

      <h2>Third-party services</h2>
      <p>When you use certain features, your browser connects directly to third parties:</p>
      <ul>
        <li>
          <strong>OpenStreetMap</strong> map tiles and the Overpass API (for nearby places)
          receive your IP address and the map area requested.
        </li>
        <li>
          <strong>Google Fonts</strong> delivers the site’s typefaces.
        </li>
        <li>
          <strong>Our hosting provider</strong> processes standard technical request data
          (such as IP address and browser type) to deliver and secure the site.
        </li>
        <li>
          Linked websites — universities, NSFAS, news publishers — apply their own privacy
          policies once you leave Student Companion.
        </li>
      </ul>

      <h2>Children</h2>
      <p>
        The site is intended for university students. It does not knowingly collect information
        from anyone, including children.
      </p>

      <h2>Your rights</h2>
      <p>
        Because we don’t hold personal information about you, there is usually nothing for us
        to access, correct or delete. You remain in control of the data stored in your own
        browser. If you believe your rights under POPIA have been affected, you may contact the{' '}
        <a href="https://inforegulator.org.za" target="_blank" rel="noreferrer">
          Information Regulator
        </a>
        .
      </p>

      <h2>Changes</h2>
      <p>
        If future features (such as optional accounts or a live AI assistant) change how data is
        handled, this policy will be updated before they launch.
      </p>
    </LegalPage>
  )
}
