import { Card, Typography, Container } from "@mui/material";

export default function SectionCard({ title, description }) {
  return (
    <Container>
      <Card sx={{ textAlign: "center", py: 3, px: 1, mt: 2 }}>
        <Typography variant="h4">{title}</Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mt: 2 }}>
          {description}
        </Typography>
      </Card>
    </Container>
  );
}
