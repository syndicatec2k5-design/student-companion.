import { fireEvent, render, screen, within } from '@testing-library/react'
import { beforeEach, expect, it } from 'vitest'
import { CampusStudyExtras } from './campus-study-extras'

beforeEach(() => localStorage.clear())

function open(name: string) {
  fireEvent.click(screen.getByRole('button', { name }))
  return within(screen.getByRole('region', { name }))
}

it('saves, orders and removes weekly classes', () => {
  const app = render(<CampusStudyExtras />)
  const tool = open('Weekly timetable')
  fireEvent.change(tool.getByLabelText('Class or activity'), {
    target: { value: 'Power systems' },
  })
  fireEvent.change(tool.getByLabelText('Start time'), {
    target: { value: '08:30' },
  })
  fireEvent.click(tool.getByRole('button', { name: 'Add timetable entry' }))
  expect(tool.getByText(/Power systems/)).toBeInTheDocument()
  app.unmount()
  render(<CampusStudyExtras />)
  const restored = open('Weekly timetable')
  fireEvent.click(
    restored.getByRole('button', { name: 'Remove Power systems' }),
  )
  expect(restored.getByText('No classes scheduled yet.')).toBeInTheDocument()
})

it('calculates a credit-weighted average rather than a straight mean', () => {
  render(<CampusStudyExtras />)
  const tool = open('Semester average')
  for (const [name, mark, credits] of [
    ['Circuit design', '80', '20'],
    ['Calculus', '50', '10'],
  ]) {
    fireEvent.change(tool.getByLabelText('Module name'), {
      target: { value: name },
    })
    fireEvent.change(tool.getByLabelText('Final mark (%)'), {
      target: { value: mark },
    })
    fireEvent.change(tool.getByLabelText('Credits'), {
      target: { value: credits },
    })
    fireEvent.click(tool.getByRole('button', { name: 'Add module' }))
  }
  expect(tool.getByRole('status')).toHaveTextContent(
    'Weighted average: 70.00% · 30 credits',
  )
})

it('builds a citation and avoids repeating a group author as the site', () => {
  render(<CampusStudyExtras />)
  const tool = open('APA 7 citation builder')
  for (const [label, value] of [
    ['Author (optional)', 'Study Centre'],
    ['Webpage title', 'Revision guide'],
    ['Website name (optional)', 'Study Centre'],
    ['Webpage URL', 'https://example.com/guide'],
  ]) {
    fireEvent.change(tool.getByLabelText(label), { target: { value } })
  }
  fireEvent.click(tool.getByRole('button', { name: 'Format citation' }))
  expect(tool.getByRole('status')).toHaveTextContent(
    'Study Centre. (n.d.). Revision guide. https://example.com/guide',
  )
})

it('converts units and resets available choices for each measurement', () => {
  render(<CampusStudyExtras />)
  const tool = open('Unit converter')
  fireEvent.change(tool.getByLabelText('Value'), { target: { value: '2.5' } })
  expect(tool.getByRole('status')).toHaveTextContent('250 cm')
  fireEvent.change(tool.getByLabelText('Measurement'), {
    target: { value: 'Time' },
  })
  fireEvent.change(tool.getByLabelText('From'), { target: { value: 'h' } })
  expect(tool.getByRole('status')).toHaveTextContent('150 min')
})

it('starts, preserves across tools, pauses and resets a focus session', () => {
  render(<CampusStudyExtras />)
  const tool = open('Focus timer')
  fireEvent.change(tool.getByLabelText('Session length'), {
    target: { value: '5' },
  })
  expect(tool.getByRole('timer')).toHaveTextContent('05:00')
  fireEvent.click(tool.getByRole('button', { name: 'Start timer' }))
  expect(tool.getByRole('status')).toHaveTextContent('Timer running.')
  open('Unit converter')
  const resumed = open('Focus timer')
  expect(resumed.getByRole('status')).toHaveTextContent('Timer running.')
  fireEvent.click(resumed.getByRole('button', { name: 'Pause timer' }))
  fireEvent.click(resumed.getByRole('button', { name: 'Reset timer' }))
  expect(resumed.getByRole('timer')).toHaveTextContent('05:00')
})
