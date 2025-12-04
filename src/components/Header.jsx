"use client";

import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { NoSsr } from "@mui/material";
import Link from "next/link";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  // const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  // const isMobile = useMediaQuery(theme.breakpoints.down("md"), {
  //   defaultMatches: true,
  //   noSsr: true,
  // });

  return (
    <>
      {/* <NoSsr> */}
      <AppBar position="fixed" sx={{ zIndex: theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <Typography
            variant="h6"
            // component={mobileOpen ? "div" : Link}
            // href={mobileOpen ? undefined : "/"}
            sx={{
              flexGrow: 1,
              fontWeight: 700,
              fontSize: "1.5rem",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            Bills Calculator
          </Typography>
        </Toolbar>
      </AppBar>
      {/* </NoSsr> */}
    </>
  );
}
