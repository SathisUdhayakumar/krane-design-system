import { useState } from 'react'
import { Button } from '../components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../components/ui/card'

export function TokenPreview() {
  const [isDark, setIsDark] = useState(false)

  const toggleTheme = () => {
    setIsDark(!isDark)
    document.documentElement.classList.toggle('dark', !isDark)
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-card sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-foreground">Krane Design System</h1>
              <p className="text-sm text-muted-foreground mt-1">Token Preview & Validation</p>
            </div>
            <Button variant="outline" size="sm" onClick={toggleTheme}>
              {isDark ? 'Light' : 'Dark'} Mode
            </Button>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-8 py-12 space-y-12">
        <section>
          <h2 className="text-3xl font-bold text-foreground mb-2">Semantic Colors</h2>
          <p className="text-muted-foreground mb-8">Background, foreground, card, popover, muted, and accent colors</p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Background</CardTitle>
                <CardDescription>Main background color</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="h-20 rounded-lg bg-background border border-border"></div>
                  <div className="text-xs font-mono text-muted-foreground">
                    Light: #FFFFFF<br />
                    Dark: #030213
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-foreground mb-2">Button Variants</h2>
          <Card>
            <CardHeader>
              <CardTitle>All Variants</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-wrap gap-3">
                <Button variant="default">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="link">Link</Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  )
}
