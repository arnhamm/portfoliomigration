import { PortableTextBlock } from '@portabletext/types'
import { SanityImageAsset } from '@sanity/image-url/lib/types/types'

export interface Project {
  _id: string
  name: string
  slug: {
    current: string
  }
  year: number
  roleTitle: string
  client: string
  summary: string
  isFeatured?: boolean
  isNDA?: boolean
  outcomesShort?: string
  cardImage?: {
    asset: SanityImageAsset
    alt?: string
  }
  heroImage?: {
    asset: SanityImageAsset
    alt?: string
  }
  tags?: string[]
  overview?: PortableTextBlock[]
  problem?: PortableTextBlock[]
  approach?: PortableTextBlock[]
  solution?: PortableTextBlock[]
  outcomes?: PortableTextBlock[]
  reflection?: PortableTextBlock[]
  gallery?: Array<{
    asset: SanityImageAsset
    caption?: string
  }>
  externalLink?: string
}
