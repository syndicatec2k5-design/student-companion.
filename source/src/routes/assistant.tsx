import { createFileRoute } from '@tanstack/react-router'

import { StudentWorkspace } from '@/components/student-workspace'

export const Route = createFileRoute('/assistant')({
  head: () => ({ meta: [{ title: 'CampusAI · Student Companion' }] }),
  component: () => <StudentWorkspace mode="assistant" />,
})
