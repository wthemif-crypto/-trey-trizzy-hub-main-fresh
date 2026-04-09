'use client'

import { SectionHeader } from '@/components/ui/section-header'
import { ThemeToggleExpanded } from '@/components/theme-toggle'
import { Settings, Palette } from 'lucide-react'

export function SettingsSection() {
  return (
    <section className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          title="Preferences"
          subtitle="Settings"
        />
        
        <div className="mt-8 md:mt-12">
          <div className="glass-card rounded-2xl p-6 md:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20">
                  <Palette className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-medium">Appearance</h3>
                  <p className="text-sm text-muted-foreground">
                    Choose between light and dark liquid glass
                  </p>
                </div>
              </div>
              
              <ThemeToggleExpanded />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
