import WikiHeader from "@/components/WikiHeader"
import { redirect } from "next/navigation";
import { joinSlugParts } from "@/lib/helpers";
import { isAuthenticated } from "@/lib/auth";
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Toolbar from '@mui/material/Toolbar';
import Header from "@/components/Header";

export default async function WikiEditorLayout(props: LayoutProps<"/edit/[[...slug]]">) {
  const { slug } = await props.params
  const hasAuth = await isAuthenticated()
  if (!hasAuth) {
    redirect(`/-/${joinSlugParts(slug)}`)
  }
  return (
    <Box sx={{ display: 'flex' }}>
      <Header
        position="fixed"
      >
        <Toolbar>
          <WikiHeader breadcrumb={slug ?? []} isAuthenticated={hasAuth} />
        </Toolbar>
      </Header>
      <Container>
        <Toolbar />
        {props.children}
      </Container>
    </Box>
  )
}
