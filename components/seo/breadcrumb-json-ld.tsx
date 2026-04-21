import { withHomeBreadcrumb, type BreadcrumbItem } from '@/lib/breadcrumbs'

interface BreadcrumbJsonLdProps {
  items?: BreadcrumbItem[]
}

export function BreadcrumbJsonLd({ items = [] }: BreadcrumbJsonLdProps) {
  const structuredData = withHomeBreadcrumb(items)

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}
