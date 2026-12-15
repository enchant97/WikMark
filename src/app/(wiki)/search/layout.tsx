import Header from "@/components/Header";
import WikiHeader from "@/components/WikiHeader";
import { isAuthenticated } from "@/lib/auth";
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Toolbar from '@mui/material/Toolbar';

export default async function WikiSearchLayout(props: LayoutProps<"/search">) {
  const hasAuth = await isAuthenticated()
  return (<>
    <Box sx={{ display: 'flex' }}>
      <Header
        position="fixed"
      >
        <Toolbar>
          <WikiHeader breadcrumb={[]} isAuthenticated={hasAuth} />
        </Toolbar>
      </Header>
      <Container>
        <Toolbar />
        {props.children}
      </Container>
    </Box>
  </>)
}
