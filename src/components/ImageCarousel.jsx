"use client";

import { useState } from "react";
import { Box, IconButton, Typography, useTheme } from "@mui/material";
import { KeyboardArrowLeft, KeyboardArrowRight } from "@mui/icons-material";

const ImageCarousel = () => {
  const [activeStep, setActiveStep] = useState(0);
  const theme = useTheme();

  const carouselItems = [
    {
      img: "/images/pic2.jpg",
      title: "",
      description: "",
    },
    {
      img: "/images/pic3.jpg",
      title: "",
      description: "",
    },
    {
      img: "/images/pic4.jpg",
      title: "",
      description: "",
    },
    {
      img: "/images/pic5.jpg",
      title: "",
      description: "",
    },
    {
      img: "/images/pic6.jpg",
      title: "",
      description: "",
    },
    {
      img: "/images/pic7.jpg",
      title: "",
      description: "",
    },
    {
      img: "/images/pic8.jpg",
      title: "",
      description: "",
    },
    {
      img: "/images/pic10.jpg",
      title: "",
      description: "",
    },
    {
      img: "/images/mic88.jpg",
      title: "",
      description: "",
    },
    {
      img: "/images/gopro2.jpg",
      title: "",
      description: "",
    },
  ];

  // const carouselItems = [
  //   {
  //     img: "/images/pic2.jpg",
  //     title: "Project Showcase 1",
  //     description: "A high-precision industrial part I designed and printed.",
  //   },
  //   {
  //     img: "/images/pic3.jpg",
  //     title: "Project Showcase 2",
  //     description: "Functional prototype with complex geometry.",
  //   },
  //   {
  //     img: "/images/pic4.jpg",
  //     title: "Project Showcase 3",
  //     description: "Customer installation with final product delivery.",
  //   },
  //   {
  //     img: "/images/pic5.jpg",
  //     title: "Project Showcase 4",
  //     description: "CAD design to finished print comparison.",
  //   },
  //   {
  //     img: "/images/pic6.jpg",
  //     title: "Project Showcase 5",
  //     description: "Another example of technical expertise.",
  //   },
  //   {
  //     img: "/images/pic7.jpg",
  //     title: "Project Showcase 6",
  //     description: "Customer installation with final product delivery.",
  //   },
  //   {
  //     img: "/images/pic8.jpg",
  //     title: "Project Showcase 7",
  //     description: "CAD design to finished print comparison.",
  //   },
  //   {
  //     img: "/images/pic10.jpg",
  //     title: "Project Showcase 8",
  //     description: "Another example of technical expertise.",
  //   },
  //   {
  //     img: "/images/mic88.jpg",
  //     title: "Project Showcase 9",
  //     description: "Another example of technical expertise.",
  //   },
  // ];

  const maxSteps = carouselItems.length;

  const handleNext = () => {
    setActiveStep((prevStep) => (prevStep + 1) % maxSteps);
  };

  const handleBack = () => {
    setActiveStep((prevStep) => (prevStep - 1 + maxSteps) % maxSteps);
  };

  return (
    <Box
      sx={{
        width: "100%",
        padding: { xs: 2, md: 4 }, // Margin via padding
        boxSizing: "border-box",
      }}
    >
      {/* Main Carousel Container */}
      <Box
        sx={{
          width: "100%",
          position: "relative",
          borderRadius: 2,
          overflow: "hidden",
          boxShadow: 3,
          marginBottom: 3,
        }}
      >
        {/* Main Image Display */}
        <Box
          sx={{
            width: "100%",
            aspectRatio: { xs: "4/3", md: "21/9" },
            position: "relative",
            overflow: "hidden",
          }}
        >
          <img
            src={carouselItems[activeStep].img}
            alt={carouselItems[activeStep].title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              display: "block",
            }}
          />

          {/* Overlay Text */}
          <Box
            sx={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              background:
                "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)",
              color: "white",
              padding: { xs: 3, md: 4 },
            }}
          >
            <Typography
              variant="h5"
              sx={{
                fontWeight: 600,
                fontSize: { xs: "1.25rem", md: "1.5rem" },
                mb: 1,
              }}
            >
              {carouselItems[activeStep].title}
            </Typography>
            <Typography
              variant="body1"
              sx={{
                opacity: 0.9,
                fontSize: { xs: "0.9rem", md: "1rem" },
                maxWidth: "600px",
              }}
            >
              {carouselItems[activeStep].description}
            </Typography>
          </Box>
        </Box>

        {/* Navigation Arrows */}
        <IconButton
          onClick={handleBack}
          sx={{
            position: "absolute",
            left: 16,
            top: "50%",
            transform: "translateY(-50%)",
            backgroundColor: "rgba(0,0,0,0.6)",
            color: "white",
            "&:hover": {
              backgroundColor: "rgba(0,0,0,0.8)",
            },
            display: { xs: "none", sm: "flex" },
          }}
        >
          <KeyboardArrowLeft />
        </IconButton>

        <IconButton
          onClick={handleNext}
          sx={{
            position: "absolute",
            right: 16,
            top: "50%",
            transform: "translateY(-50%)",
            backgroundColor: "rgba(0,0,0,0.6)",
            color: "white",
            "&:hover": {
              backgroundColor: "rgba(0,0,0,0.8)",
            },
            display: { xs: "none", sm: "flex" },
          }}
        >
          <KeyboardArrowRight />
        </IconButton>
      </Box>

      {/* Thumbnail Navigation */}
      <Box
        sx={{
          display: "flex",
          // justifyContent: "center",
          gap: 2,
          overflowX: "auto",
          padding: 2,
          "&::-webkit-scrollbar": {
            height: 6,
          },
          "&::-webkit-scrollbar-track": {
            backgroundColor: theme.palette.grey[200],
            borderRadius: 3,
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: theme.palette.grey[400],
            borderRadius: 3,
          },
        }}
      >
        {carouselItems.map((item, index) => (
          <Box
            key={index}
            onClick={() => setActiveStep(index)}
            sx={{
              flexShrink: 0,
              width: { xs: 80, md: 100 },
              height: { xs: 60, md: 75 },
              borderRadius: 1,
              overflow: "hidden",
              cursor: "pointer",
              position: "relative",
              border:
                activeStep === index
                  ? `3px solid ${theme.palette.secondary.main}`
                  : "3px solid transparent",
              opacity: activeStep === index ? 1 : 0.7,
              transition: "all 0.2s ease",
              "&:hover": {
                opacity: 1,
                transform: "scale(1.05)",
              },
            }}
          >
            <img
              src={item.img}
              alt={`Thumbnail ${index + 1}`}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
            {/* Active indicator dot */}
            {activeStep === index && (
              <Box
                sx={{
                  position: "absolute",
                  bottom: 4,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  backgroundColor: theme.palette.secondary.main,
                }}
              />
            )}
          </Box>
        ))}
      </Box>

      {/* Dots Indicator for Mobile */}
      <Box
        sx={{
          display: { xs: "flex", sm: "none" },
          justifyContent: "center",
          gap: 1,
          marginTop: 2,
        }}
      >
        {carouselItems.map((_, index) => (
          <Box
            key={index}
            onClick={() => setActiveStep(index)}
            sx={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor:
                activeStep === index
                  ? theme.palette.secondary.main
                  : theme.palette.grey[400],
              cursor: "pointer",
            }}
          />
        ))}
      </Box>
    </Box>
  );
};

export default ImageCarousel;
