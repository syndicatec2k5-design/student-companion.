import { Link } from '@tanstack/react-router'

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string
  updated: string
  children: React.ReactNode
}) {
  return (
    <div className="mx-auto max-w-reading px-4 py-12 sm:px-6">
      <p className="text-sm font-semibold text-primary">Student Companion</p>
      <h1 className="mt-1 text-4xl font-extrabold">{title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated {updated}</p>
      <div className="mt-8 space-y-6 leading-relaxed [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-bold [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
        {children}
      </div>
      <p className="mt-12 border-t pt-6 text-sm text-muted-foreground">
        See also: <Link to="/terms" className="text-primary underline">Terms of Use</Link> ·{' '}
        <Link to="/privacy" className="text-primary underline">Privacy Policy</Link>
      </p>
    </div>
  )
}
