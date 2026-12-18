import { getPageContentParts } from "@/lib/data/page"
import { joinSlugParts } from "@/lib/helpers"
import EditDocument from "@mui/icons-material/EditDocument"
import NoteAdd from "@mui/icons-material/NoteAdd"
import PermMedia from "@mui/icons-material/PermMedia"
import Settings from "@mui/icons-material/Settings"
import Print from "@mui/icons-material/Print";
import NextLink from "@/components/NextLink"
import RenderedPageServer from "./_ui/RenderedPageServer"
import env from "@/env"
import dynamic from "next/dynamic"
import ResponsiveButton from "@/components/ResponsiveButton"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import ButtonGroup from '@mui/material/ButtonGroup';
import { Metadata } from "next"
import IconButton from "@mui/material/IconButton"
import { SetHeaderMenu } from "@/components/WikiHeaderContext"
import AssetsList from "./_ui/AssetsList"
import { Suspense } from "react"
import PageFooter from "./_ui/PageFooter"
import Paper from "@mui/material/Paper"

const RenderedPageClient = dynamic(() => import("./_ui/RenderedPageClient"))

export async function generateMetadata(props: PageProps<"/-/[[...slug]]">): Promise<Metadata> {
  const { slug } = await props.params
  const fullSlug = joinSlugParts(slug)
  const rawContentSlug = fullSlug === "" ? "_index.md" : `${fullSlug}.md`
  return {
    alternates: {
      types: {
        "text/markdown": `/api/raw/${rawContentSlug}`,
      },
    },
  }
}

export default async function WikiViewPage(props: PageProps<"/-/[[...slug]]">) {
  const { slug } = await props.params
  const authSession = await auth.api.getSession({ headers: await headers() })
  const fullSlug = joinSlugParts(slug)
  const baseUrl = `${env.PUBLIC_URL}/${fullSlug}`
  const printUrl = `${env.PUBLIC_URL}/print/-/${fullSlug}`
  const pageContentParts = await getPageContentParts(fullSlug)
  const enablePageTitle = env.ENABLE_PAGE_TITLE
  const showAssets = env.ENABLE_SHOW_ASSETS

  return (
    <>
      <SetHeaderMenu>
        {authSession && (
          <ButtonGroup>
            <ResponsiveButton startIcon={<NoteAdd />} LinkComponent={NextLink} href={`/new/${fullSlug}`}>New</ResponsiveButton>
            <ResponsiveButton startIcon={<Settings />} LinkComponent={NextLink} href={`/settings/${fullSlug}`}>Settings</ResponsiveButton>
            <ResponsiveButton startIcon={<PermMedia />} LinkComponent={NextLink} href={`/assets/${fullSlug}`}>Assets</ResponsiveButton>
            <ResponsiveButton startIcon={<EditDocument />} LinkComponent={NextLink} href={`/edit/${fullSlug}`}>Edit</ResponsiveButton>
          </ButtonGroup>
        )}
        <IconButton
          color="primary"
          LinkComponent={NextLink}
          target="_blank"
          href={printUrl}
        ><Print fontSize="small" />
        </IconButton>
      </SetHeaderMenu>
      {env.ENABLE_CLIENT_RENDERING
        ? <RenderedPageClient slugParts={slug} content={pageContentParts.content} metadata={pageContentParts.metadata} baseUrl={baseUrl} enablePageTitle={enablePageTitle} />
        : <RenderedPageServer slugParts={slug} content={pageContentParts.content} metadata={pageContentParts.metadata} baseUrl={baseUrl} enablePageTitle={enablePageTitle} />
      }
      {showAssets &&
        <Suspense>
          <Paper sx={{ paddingInline: 2, paddingBlock: 1 }}>
            <h2 style={{ margin: 0, marginBottom: "0.25rem" }}>Assets</h2>
            <AssetsList pageSlug={fullSlug} />
          </Paper>
        </Suspense>
      }
      <PageFooter metadata={pageContentParts.metadata} />
    </>
  )
}
