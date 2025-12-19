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
        title="A Track Record in Technical Service & Support"
        description="My experience in customer-facing roles is built on a simple principle: listening to the user is the fastest path to a better product and a stronger business."
      />
      <SectionCard
        title="Direct Customer Insight Drives Results"
        description="As a Kitchen Manager, I implemented a customer feedback system that identified our top three service delays. By retraining staff on these specific pain points, we reduced complaint rates by 40% within a quarter. This measurable improvement in customer satisfaction directly contributed to a 15% increase in repeat business and was recognized with a performance-based pay rise."
      />
      <SectionCard
        title="Technical Support & Complex Problem-Solving"
        description="At a leading UK coding bootcamp, I rotated through the engineer help desk, troubleshooting live coding environments for hundreds of students. This role required diagnosing vague issues ('my code won't run'), methodically isolating causes (from syntax errors to platform bugs), and communicating clear solutions. A perfect parallel for diagnosing and explaining technical issues with industrial machinery to customers on-site."
      />
      <SectionCard
        title="Building Products with Users"
        description="Founding a tech startup taught me the product side of support. While developing and 3D printing a consumer product, I handled all customer interactions from pre-sales technical questions to post-purchase troubleshooting. This end-to-end involvement ensured our design iterations were guided by real user needs and that support was built into the product experience from the start."
      />
      <SectionCard
        title="My Approach"
        description="Whether explaining a complex concept to a novice, calming a frustrated customer, or translating user feedback into actionable improvements, I focus on clarity, patience, and solutions that work for both the customer and the business."
      />
      <PagesCard
        title="My Hands-On 3D Printing Journey"
        description="I started using 3D printers 9 years ago when it was new to most people. My expertise with 3D printers wasn't built from manuals, but from trial, error, and systematic problem-solving. I learned that a successful print is a chain of precise settings, where one weak link can compromise the entire project."
      />
      <SectionCard
        title="The Foundation: Getting the First Layer Right"
        description="My biggest early lesson was that everything depends on the first layer. A poorly leveled bed - even by a fraction of a millimeter - causes weak adhesion, leading to prints detaching mid-job or edges warping upwards. I mastered manual bed leveling and learned how environmental factors like drafts or a cold room could trigger these same problems, teaching me to control the printer's entire operating environment."
      />
      <SectionCard
        title="Balancing Strength, Time, and Material"
        description="Moving past bed-leveling, I familiarised myself more with the slicer software (MakerBot) to understand how settings interact:

Layer Height: Finding the sweet spot between speed (taller layers) and smooth, detailed finishes (shorter layers) for each project.

Infill: Experimenting with density and patterns to create parts that were strong enough for their purpose but didn't waste time and plastic. For example a simple shelf bracket needs 30-40% infill, while a decorative model might only need 15%."
      />
      <SectionCard
        title="Diagnosing and Solving Print Failures"
        description="Print failures happened especially at the early stages. Stringing between parts? That meant adjusting retraction settings. A print crumbling? Likely underextrusion, requiring a check of the nozzle temperature or filament flow rate. Each failed print became a diagnostic puzzle, moving me from simply running the machine to truly understanding its mechanics."
      />
      <SectionCard
        title="From User to Technician"
        description="This deep, practical knowledge of what can go wrong, and exactly how to fix it, is what I bring to a technical service role. I don't just know how to operate a printer, I understand the physics and common pitfalls of the printing process, which allows me to quickly diagnose issues, whether they're in the machine calibration, the software settings, or the environment."
      />
      <PagesCard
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
