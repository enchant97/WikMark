import { getReaderSettings } from "@/lib/actions";
import { joinSlugParts, makePageParentTitle, makePageTitle } from "@/lib/helpers";
import { type PageTreeEntry } from "@/lib/search/db";
import Link from "next/link";

export default async function WikiNav({ parentTitle, slugParts, relPageTree }: {
  parentTitle: string,
  slugParts: string[],
  relPageTree: PageTreeEntry[],
}) {
  const settings = await getReaderSettings()
  return (
    <nav aria-label="Pages" className={`fontScale-${settings.fontScale}`}>
      <ul className="navLink">
        {slugParts.length !== 0 && (
          <li className="link"><Link href={`/reader/-/${joinSlugParts(slugParts.slice(0, -1))}`}>Back ({makePageParentTitle(parentTitle, slugParts)})</Link></li>
        )}
        {relPageTree.map(({ slug, title }) => (
          <li className="link" key={slug}><Link
            href={`/reader/-/${slug}`}
          >{makePageTitle(slug.split("/"), { title })}</Link></li>
        ))}
      </ul>
    </nav>
  )
}
