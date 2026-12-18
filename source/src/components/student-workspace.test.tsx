import { fireEvent, render, screen } from '@testing-library/react'
import type { ReactNode } from 'react'
import { beforeEach, expect, it, vi } from 'vitest'

import { StudentWorkspace } from '@/components/student-workspace'
import { CompanionProvider } from '@/lib/companion-store'

vi.mock('@tanstack/react-router', () => ({
  Link: ({ to, children }: { to: string; children: ReactNode }) => (
    <a href={to}>{children}</a>
  ),
}))

beforeEach(() => localStorage.clear())

function renderTools() {
  return render(
    <CompanionProvider>
      <StudentWorkspace mode="tools" />
    </CompanionProvider>,
  )
}

it('shows the tools workspace and keeps completed tasks when opened again', () => {
  const first = renderTools()
  expect(
    screen.getByRole('heading', { name: 'Student tools' }),
  ).toBeInTheDocument()
  expect(
    screen.queryByRole('heading', { name: 'Ask the CampusAI assistant' }),
  ).not.toBeInTheDocument()
  expect(
    screen.getByRole('button', { name: /PDF to Word/ }),
  ).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: /Study planner/ }))
  fireEvent.change(screen.getByLabelText('Study task'), {
    target: { value: 'Submit lab report' },
  })
  fireEvent.click(screen.getByRole('button', { name: 'Add task' }))
  fireEvent.click(
    screen.getByRole('checkbox', { name: 'Mark Submit lab report complete' }),
  )
  first.unmount()

  renderTools()
  fireEvent.click(screen.getByRole('button', { name: /Study planner/ }))
  expect(
    screen.getByRole('checkbox', { name: 'Mark Submit lab report complete' }),
  ).toBeChecked()
  fireEvent.click(screen.getByRole('button', { name: 'Delete task' }))
  expect(screen.queryByText('Submit lab report')).not.toBeInTheDocument()
})
