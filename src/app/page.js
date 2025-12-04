import { Box, Typography, Container, Stack } from "@mui/material";

import CalculatorForm from "../components/CalculatorForm";

export default function Home() {
  return (
    <>
      <Box
        sx={{
          backgroundImage: "url(/images/euros2.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "20vh",
          display: "flex",
          alignItems: "center",
          position: "relative",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.3)",
            zIndex: 1,
          },
        }}
      >
        <Container sx={{ position: "relative", zIndex: 1 }}>
          <Stack
            alignItems="center"
            justifyContent="center"
            textAlign="center"
            spacing={7}
            sx={{ height: "100%" }}
          >
            <Typography
              variant="h1"
              color="white"
              sx={{ textShadow: "0 4px 12px rgba(0,0,0,0.9)" }}
            >
              Get Payments Share
            </Typography>
          </Stack>
        </Container>
      </Box>
      <CalculatorForm />
    </>
  );
}
