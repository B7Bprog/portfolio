import { Box, Typography, Container, Stack } from "@mui/material";

import PagesCard from "../components/PagesCard";
import PrintingPortfolioGallery from "../components/PrintingPortfolioGallery";
import ImageCarousel from "../components/ImageCarousel";
import SectionCard from "../components/SectionCard";
import CadCarousel from "../components/CadCarousel";
import BahtinovGallery from "../components/BahtinovGallery";
import BahtinovCarousel from "../components/BahtinovCarousel";
import DovetailGallery from "../components/DovetailGallery";
import DovetailCarousel from "../components/DovetailCarousel";
import ElectronicsGallery from "../components/ElectronicsGallery";
import ElectronicsCarousel from "../components/ElectronicsCarousel";

export default function Home() {
  return (
    <>
      <Box
        sx={{
          backgroundImage: "url(/images/3dprinter.jpg)",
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
              Professional Portfolio
            </Typography>
          </Stack>
        </Container>
      </Box>
      <PagesCard
        title="3D Printing Experience"
        description="I started using 3D printers 8 years ago when it was new to most people. I have hands-on experience with the full product lifecycle: designing functional parts, setting up and operating printers, producing final products, and directly selling and supporting customers. This end-to-end involvement ensures I understand both the technical process and the user's needs. This portfolio showcases selected projects from each stage of that process."
      />
      <SectionCard
        title="Binaural Microphone"
        description="Designed in Autodesk 3DS Max, sliced with MakerBot software, and FDM printed on a MakerBot system."
      />
      <PrintingPortfolioGallery />
      <ImageCarousel />
      <SectionCard
        title="CAD Models"
        description="Screenshots of the 3D design. Original files are available on request."
      />
      <CadCarousel />
      <SectionCard
        title="Bahtinov Mask for Telescopes"
        description="Designed in Tinkercad, printed with Bambulab printer"
      />
      <BahtinovGallery />
      <BahtinovCarousel />
      <SectionCard
        title="Dovetail Telescope Mount"
        description="Designed in Tinkercad, printed with Bambulab printer. Heat treated to improve layer adhesion. High infill and honeycomb pattern used for rigidity."
      />
      <DovetailGallery />
      <DovetailCarousel />
      <PagesCard
        title="Electronics Projects"
        description="I started using 3D printers 8 years ago when it was new to most people. I have hands-on experience with the full product lifecycle: designing functional parts, setting up and operating printers, producing final products, and directly selling and supporting customers. This end-to-end involvement ensures I understand both the technical process and the user's needs. This portfolio showcases selected projects from each stage of that process."
      />
      <ElectronicsGallery />
      <ElectronicsCarousel />
    </>
  );
}
