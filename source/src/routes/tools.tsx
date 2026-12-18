import { createFileRoute } from '@tanstack/react-router'

import { StudentWorkspace } from '@/components/student-workspace'

export const Route = createFileRoute('/tools')({
  head: () => ({ meta: [{ title: 'Student tools · Student Companion' }] }),
  component: () => <StudentWorkspace mode="tools" />,
})
