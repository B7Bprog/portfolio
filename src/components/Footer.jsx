import { Box, Container, Typography } from "@mui/material";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "primary.main",
        color: "white",
        py: 1,
        mt: "auto",
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            alignItems: "center",
            gap: 1,
          }}
        >
          <Typography variant="h6" component="div" sx={{ fontWeight: 700 }}>
            Professional Portfolio
          </Typography>

          <Typography
            variant="body2"
            sx={{ textAlign: { xs: "center", md: "left" } }}
          >
            © {currentYear} Precision in practice
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
