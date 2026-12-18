import { use } from "react"
import { SearchResult } from "@/lib/index/types";

export default function SearchResults(props: {
  searchResultsAction: Promise<SearchResult[] | null>
}) {
  const searchResults = use(props.searchResultsAction)

  if (searchResults === null) {
    return <p>Enter a search query to start.</p>
  }

  if (searchResults.length === 0) {
    return <p>No results found.</p>
  }
  return (
    <ul className="searchResults">
      {searchResults !== null && searchResults.map((result) => (
        <li key={result.slug}>
          <div className="searchResult">
            <span>{result.title || "-"}</span>
            <code>{result.slug || "_index"}</code>
            <span>
              {result.segments.map((seg, i) => seg.type === "match"
                ? <mark key={i}>{seg.content}</mark>
                : <span key={i}>{seg.content}</span>
              )}
            </span>
            <a href={`/reader/-/${result.slug}`}>Go</a>
          </div>
        </li>
      ))}
    </ul>
  )
}
