"use client" // HACK there is a bundler issue when this is removed, otherwise this does support SSR
import NextLink from "@/components/NextLink";
import HomeIcon from '@mui/icons-material/Home';
import Logout from "@mui/icons-material/Logout";
import Login from "@mui/icons-material/Login";
import { joinSlugParts } from "@/lib/helpers";
import ResponsiveButton from "@/components/ResponsiveButton";
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Divider from '@mui/material/Divider';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import { HeaderMenu } from "@/components/WikiHeaderContext";

export default function WikiHeader(props: {
  breadcrumb: string[],
  isAuthenticated: boolean,
}) {
  return (
    <>
      <Breadcrumbs
        aria-label="breadcrumb"
        sx={{
          flexGrow: 1,
          overflowX: "auto",
          "& ol": { flexWrap: 'nowrap' },
          "& li": { whiteSpace: "nowrap" },
        }}>
        {/* TODO add aria-current="page" support and primary text color */}
        <Link
          color="inherit"
          underline="hover"
          component={NextLink}
          href="/-"
          sx={{ display: 'flex', alignItems: 'center' }}
        ><HomeIcon fontSize="inherit" />
        </Link>
        {props.breadcrumb.map((crumb, i) => {
          const joinedCrumb = joinSlugParts(props.breadcrumb.slice(0, i + 1))
          return (
            <Link
              key={joinedCrumb}
              color="inherit"
              underline="hover"
              component={NextLink}
              href={`/-/${joinedCrumb}`}
            >{crumb}</Link>
          )
        })}
      </Breadcrumbs>
      <Stack spacing={1} direction="row" divider={<Divider orientation="vertical" flexItem />}>
        <HeaderMenu />
        {props.isAuthenticated
          ? <ResponsiveButton
            variant="outlined"
            startIcon={<Logout />}
            LinkComponent={NextLink}
            href="/auth/sign-out"
          >Sign-Out</ResponsiveButton>
          : <ResponsiveButton
            variant="outlined"
            startIcon={<Login />}
            LinkComponent={NextLink}
            href="/auth/sign-in"
          >Sign-In</ResponsiveButton>
        }
      </Stack>
    </>
  )
}
