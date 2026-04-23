export function shouldHideAppShell(pathname: string | null) {
  if (!pathname) return false

  return pathname.startsWith('/auth') || pathname.startsWith('/fan-hub/welcome') || pathname.startsWith('/admin')
}
