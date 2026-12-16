"use client";
import React, { PropsWithChildren, use, useEffect } from 'react';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Toolbar from '@mui/material/Toolbar';
import WikiHeader from '@/components/WikiHeader';
import WikiDrawerTree from './WikiDrawerTree';
import Form from 'next/form';
import SearchButton from './DrawerSearchButton';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Header from '@/components/Header';
import { PageTreeEntry } from '@/lib/index/types';

const drawerWidth = 240;

function saveDrawerIsOpen(isOpen: boolean) {
  window.sessionStorage.setItem("wikiDrawerIsOpen", JSON.stringify(isOpen))
}

function loadDrawerIsOpen(): boolean {
  if (typeof window === "undefined") { return false }
  return JSON.parse(window.sessionStorage.getItem("wikiDrawerIsOpen") ?? "false") === true
}

interface Props extends PropsWithChildren {
  parentTitle: string
  slugParts: string[]
  relPageTree: Promise<PageTreeEntry[]>
  isAuthenticated: boolean,
}

export default function WikiDrawer(props: Props) {
  const [mobileOpen, setMobileOpen] = React.useState(loadDrawerIsOpen());
  const [isClosing, setIsClosing] = React.useState(false);
  const relPageTree = use(props.relPageTree)

  useEffect(() => {
    saveDrawerIsOpen(mobileOpen)
  }, [mobileOpen])

  const handleDrawerClose = () => {
    setIsClosing(true);
    setMobileOpen(false);
  };

  const handleDrawerTransitionEnd = () => {
    setIsClosing(false);
  };

  const handleDrawerToggle = () => {
    if (!isClosing) {
      setMobileOpen(!mobileOpen);
    }
  };

  const drawer = (
    <div>
      <Toolbar>
        <Form action={"/search"}>
          <Stack direction="row" spacing={1}>
            <TextField size="small" label="Search" name="q" fullWidth />
            <SearchButton />
          </Stack>
        </Form>
      </Toolbar>
      <Divider />
      <WikiDrawerTree
        parentTitle={props.parentTitle}
        relPageTree={relPageTree}
        slugParts={props.slugParts}
      />
    </div>
  );

  return (
    <Box sx={{ display: { sm: 'flex' } }}>
      <Header
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <WikiHeader breadcrumb={props.slugParts} isAuthenticated={props.isAuthenticated} />
        </Toolbar>
      </Header>
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
      >
        {/* The implementation can be swapped with js to avoid SEO duplication of links. */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onTransitionEnd={handleDrawerTransitionEnd}
          onClose={handleDrawerClose}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
          slotProps={{
            root: {
              keepMounted: true, // Better open performance on mobile.
            },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>
      <Box
        component="main"
        sx={{ flexGrow: 1, p: 3, width: { sm: `calc(100% - ${drawerWidth}px)` } }}
      >
        <Toolbar />
        {props.children}
      </Box>
    </Box>
  );
}
