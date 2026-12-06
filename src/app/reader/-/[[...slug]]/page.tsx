import { joinSlugParts, makePageTitle, renderMarkdown } from "@/lib/helpers";
import WikiNav from "./_ui/WikiNav";
import env from "@/env";
import { getPageContentParts } from "@/lib/data/page";
import { getReaderSettings, getRelPageTree } from "@/lib/actions";
import { getPageTitle } from "@/lib/search/db";

export default async function WikiPage(props: PageProps<"/reader/-/[[...slug]]">) {
  const { slug: slugParts } = await props.params
  const slug = joinSlugParts(slugParts)
  const parentSlug = slugParts?.slice(undefined, -1) ?? []
  const parentTitle = getPageTitle(joinSlugParts(parentSlug))
  if (parentTitle === undefined) throw new Error("failed to get page title")
  const baseUrl = `${env.PUBLIC_URL}`
  const basePageUrl = `${env.PUBLIC_URL}/reader/${slug}`
  const { content, metadata } = await getPageContentParts(slug)
  const enablePageTitle = env.ENABLE_PAGE_TITLE
  const pageTitle = makePageTitle(metadata.title, slugParts)
  const renderedContent = await renderMarkdown(content, { pageSlug: slug, baseUrl, basePageUrl })
  const relPageTree = await getRelPageTree(slug)
  const settings = await getReaderSettings()
  return (
    <>
      <WikiNav parentTitle={parentTitle} slugParts={slugParts ?? []} relPageTree={relPageTree} />
      <article
        className={`prose fontScale-${settings.fontScale} textAlign-${settings.textAlign} maxWidth-${settings.maxWidth}`}
        id="mainContent"
        itemScope={true}
        itemType={"https://schema.org/TextDigitalDocument"}
      >
        {enablePageTitle && <header>
          <h1 itemProp={"name headline"}>{pageTitle}</h1>
        </header>}
        <div className="wikiProse" dangerouslySetInnerHTML={{ __html: renderedContent }}></div>
      </article>
    </>
  )
}
