export interface IndexedPage {
  slug: string
  title: string
  content: string
}

export interface DiscoveredPagePath {
  type: "file" | "dir"
  path: string
}

export interface PageTreeEntry {
  slug: string
  title: string
}

export interface MatchSegment {
  type: "text" | "match"
  /** raw content, not sanitised! */
  content: string
}

export interface SearchResult {
  slug: string
  title: string
  /** raw excerpt, not sanitised! */
  excerpt: string
  segments: MatchSegment[]
  rank: number
}
