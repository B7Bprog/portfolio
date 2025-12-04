"use client";

import { Box } from "@mui/material";
import Header from "./Header";
import Footer from "./Footer";
import { ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import theme from "../theme";
import { NoSsr } from "@mui/material";

export default function Layout({ children }) {
  return (
    <NoSsr>
      <ThemeProvider theme={theme}>
        <CssBaseline />

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            minHeight: "100dvh",
          }}
        >
          <Header />

          <Box
            component="main"
            sx={{
              // flex: 1,
              mt: 7,
              minHeight: "calc(100dvh - 64px - 80px)",
              pb: "20px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {children}
          </Box>

          <Footer />
        </Box>
      </ThemeProvider>
    </NoSsr>
  );
}
