import { absoluteUrl } from '@/lib/site-config'

export interface BreadcrumbItem {
  name: string
  path: string
}

export function buildBreadcrumbStructuredData(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function withHomeBreadcrumb(items: BreadcrumbItem[] = []) {
  return buildBreadcrumbStructuredData([
    { name: 'Home', path: '/' },
    ...items,
  ])
}
