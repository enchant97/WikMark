import { joinSlugParts, makePageTitle, renderMarkdown } from "@/lib/helpers";
import env from "@/env";
import { getPageContentParts } from "@/lib/data/page";
import { getPageTitle } from "@/lib/search/db";
import PrintBtn from "./_ui/PrintBtn";
import PrintLoad from "./_ui/PrintLoad";

export default async function WikiPage(props: PageProps<"/print/-/[[...slug]]">) {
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
  return (
    <>
      <PrintLoad />
      <div className="printHeader">
        <PrintBtn />
      </div>
      <article
        className={"prose"}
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
