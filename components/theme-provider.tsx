'use client'

import * as React from 'react'

export type Theme = 'light' | 'dark' | 'system'
export type ThemeProviderProps = React.PropsWithChildren<{
  attribute?: 'class' | 'data-theme'
  defaultTheme?: Theme
  enableSystem?: boolean
  disableTransitionOnChange?: boolean
  storageKey?: string
}>

type ResolvedTheme = 'light' | 'dark'

type ThemeContextValue = {
  theme: Theme
  resolvedTheme: ResolvedTheme
  setTheme: (theme: Theme) => void
  themes: Theme[]
  systemTheme: ResolvedTheme
}

const ThemeContext = React.createContext<ThemeContextValue | undefined>(undefined)

function getSystemTheme(): ResolvedTheme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function applyThemeClass(attribute: 'class' | 'data-theme', theme: ResolvedTheme) {
  const root = document.documentElement

  if (attribute === 'class') {
    root.classList.remove('light', 'dark')
    root.classList.add(theme)
  } else {
    root.setAttribute('data-theme', theme)
  }

  root.style.colorScheme = theme
}

function disableTransitionsOnThemeChange() {
  const style = document.createElement('style')
  style.setAttribute('data-theme-transition', 'true')
  style.appendChild(
    document.createTextNode(
      `*,*::before,*::after{transition:none!important;-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important}`,
    ),
  )
  document.head.appendChild(style)

  return () => {
    window.getComputedStyle(document.body)
    requestAnimationFrame(() => {
      style.remove()
    })
  }
}

export function ThemeProvider({
  attribute = 'class',
  defaultTheme = 'dark',
  enableSystem = true,
  disableTransitionOnChange = false,
  storageKey = 'theme',
  children,
}: ThemeProviderProps) {
  const [theme, setThemeState] = React.useState<Theme>(defaultTheme)
  const [systemTheme, setSystemTheme] = React.useState<ResolvedTheme>('light')

  React.useEffect(() => {
    const storedTheme = window.localStorage.getItem(storageKey)

    if (storedTheme === 'light' || storedTheme === 'dark' || storedTheme === 'system') {
      setThemeState(storedTheme)
    } else if (enableSystem) {
      setThemeState('system')
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = () => {
      setSystemTheme(mediaQuery.matches ? 'dark' : 'light')
    }

    handleChange()
    mediaQuery.addEventListener('change', handleChange)

    return () => {
      mediaQuery.removeEventListener('change', handleChange)
    }
  }, [enableSystem, storageKey])

  React.useEffect(() => {
    const resolvedTheme = theme === 'system' ? systemTheme : theme

    applyThemeClass(attribute, resolvedTheme)

    if (disableTransitionOnChange) {
      return disableTransitionsOnThemeChange()
    }

    return undefined
  }, [attribute, disableTransitionOnChange, systemTheme, theme])

  React.useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, theme)
    } catch {
      // Ignore storage writes on unsupported browsers.
    }
  }, [storageKey, theme])

  const setTheme = React.useCallback(
    (nextTheme: Theme) => {
      setThemeState(nextTheme)
    },
    [],
  )

  const contextValue = React.useMemo(
    () => ({
      theme,
      resolvedTheme: theme === 'system' ? systemTheme : theme,
      setTheme,
      themes: enableSystem
        ? (['light', 'dark', 'system'] as Theme[])
        : (['light', 'dark'] as Theme[]),
      systemTheme,
    }),
    [enableSystem, theme, systemTheme, setTheme],
  )

  return <ThemeContext.Provider value={contextValue}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = React.useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}
