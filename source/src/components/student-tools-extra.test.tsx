import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'

import { BudgetTool, StudyPromptTool } from '@/components/student-tools-extra'

describe('student utilities', () => {
  beforeEach(() => localStorage.clear())

  it('calculates a shortfall, remembers amounts, and can clear them', () => {
    const view = render(<BudgetTool />)
    fireEvent.change(screen.getByLabelText('Monthly income or allowance (R)'), {
      target: { value: '1000.10' },
    })
    fireEvent.change(screen.getByLabelText('Rent or residence (R)'), {
      target: { value: '1200.25' },
    })
    expect(screen.getByText('Monthly shortfall:')).toBeInTheDocument()
    view.unmount()
    render(<BudgetTool />)
    expect(screen.getByLabelText('Rent or residence (R)')).toHaveValue(1200.25)
    fireEvent.click(screen.getByRole('button', { name: 'Clear budget' }))
    expect(screen.getByLabelText('Rent or residence (R)')).toHaveValue(null)
    expect(screen.getByText('Monthly balance:')).toBeInTheDocument()
  })

  it('ignores malformed persisted data', () => {
    localStorage.setItem('campusai:student-budget:v1', 'null')
    render(<BudgetTool />)
    expect(screen.getByLabelText('Rent or residence (R)')).toHaveValue(null)
  })

  it('builds the selected AI study prompt without opening another service', () => {
    render(<StudyPromptTool />)
    const button = screen.getByRole('button', { name: 'Copy study prompt' })
    expect(button).toBeDisabled()
    fireEvent.change(screen.getByLabelText('Study activity'), {
      target: { value: 'Quiz' },
    })
    fireEvent.change(screen.getByLabelText('Topic or concepts'), {
      target: { value: 'Kirchhoff’s circuit laws' },
    })
    expect(button).toBeEnabled()
    expect(
      (screen.getByLabelText('Generated prompt') as HTMLTextAreaElement).value,
    ).toEqual(
      expect.stringContaining(
        'Topic: Kirchhoff’s circuit laws\n\nMake five practice questions.',
      ),
    )
  })
})
