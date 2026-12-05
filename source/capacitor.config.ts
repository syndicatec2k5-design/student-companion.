import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'za.co.campusai.studentcompanion',
  appName: 'CampusAI',
  webDir: 'mobile-shell',
  server: {
    url: 'https://student-companion.syndicatec2k5.workers.dev',
    cleartext: false,
  },
}

export default config
