// import { ImageList, ImageListItem, ImageListItemBar } from "@mui/material";

// const PrintingPortfolioGallery = () => {
//   const itemData = [
//     {
//       img: "/images/euros.jpg",
//       title: "Sample Project 1",
//       description:
//         "A description of this 3D printed project and its technical details.",
//     },
//     {
//       img: "/images/euros.jpg",
//       title: "Sample Project 2",
//       description:
//         "Another example showcasing design, printing, and finishing.",
//     },
//     {
//       img: "/images/euros.jpg",
//       title: "Sample Project 3",
//       description: "Demonstrating precision and functional application.",
//     },
//     // Add more items as needed
//   ];

//   return (
//     <ImageList
//       sx={{
//         width: "100%",
//         margin: 0,
//         // Mobile: 1 column
//         // Desktop (sm and up): 2 columns
//         // Large desktop (lg and up): 3 columns
//       }}
//       variant="masonry"
//       cols={1} // Base for mobile
//       gap={8}
//     >
//       {itemData.map((item) => (
//         <ImageListItem key={item.title}>
//           <img
//             src={item.img}
//             alt={item.title}
//             loading="lazy"
//             style={{
//               width: "100%",
//               height: "auto",
//               display: "block",
//             }}
//           />
//           <ImageListItemBar
//             title={item.title}
//             subtitle={item.description}
//             sx={{
//               background:
//                 "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 70%, rgba(0,0,0,0) 100%)",
//               "& .MuiImageListItemBar-title": {
//                 color: "#ffffff",
//                 fontWeight: 600,
//               },
//               "& .MuiImageListItemBar-subtitle": {
//                 color: "rgba(255,255,255,0.8)",
//               },
//             }}
//           />
//         </ImageListItem>
//       ))}
//     </ImageList>
//   );
// };

// For responsive columns, use this responsive version instead:
// const PrintingPortfolioGalleryResponsive = () => {
//   const itemData = [
//     // ... same itemData array as above
//   ];

//   return (
//     <ImageList
//       sx={{
//         width: "100%",
//         margin: 0,
//       }}
//       variant="masonry"
//       cols={1}
//       gap={8}
//       breakpoints={{
//         600: { cols: 2 }, // 2 columns on tablet (600px and up)
//         900: { cols: 3 }, // 3 columns on desktop (900px and up)
//       }}
//     >
//       {itemData.map((item) => (
//         <ImageListItem key={item.img}>
//           <img
//             src={item.img}
//             alt={item.title}
//             loading="lazy"
//             style={{
//               width: "100%",
//               height: "auto",
//               display: "block",
//             }}
//           />
//           <ImageListItemBar
//             title={item.title}
//             subtitle={item.description}
//             sx={{
//               background:
//                 "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 70%, rgba(0,0,0,0) 100%)",
//               "& .MuiImageListItemBar-title": {
//                 color: "#ffffff",
//                 fontWeight: 600,
//               },
//               "& .MuiImageListItemBar-subtitle": {
//                 color: "rgba(255,255,255,0.8)",
//               },
//             }}
//           />
//         </ImageListItem>
//       ))}
//     </ImageList>
//   );
// };

// export default PrintingPortfolioGallery;

import { Box, Typography } from "@mui/material";

const PrintingPortfolioGallery = () => {
  const itemData = [
    {
      img: "/images/pic2.jpg",
      title: "3D Printed Binaural Microphone V1",
      description: "Designed to be mounted on SLR/DSLR cameras",
    },
    {
      img: "/images/pic10.jpg",
      title: "3D Printed Binaural Microphone V2",
      description: "To be mounted on GoPro action cameras",
    },
    {
      img: "/images/micDrawing.jpg",
      title: "Product Features",
      description:
        "Labeled diagram identifying key components, controls, and connection points for user reference",
    },
  ];

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(1, 1fr)", // 1 column on mobile
        gap: 2, // theme.spacing(2) = 16px
        width: "100%",
        marginTop: 3,
        // Tablet: 2 columns
        "@media (min-width: 600px)": {
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 3, // 24px
        },
        // Desktop: 3 columns with margins and rounded corners
        "@media (min-width: 900px)": {
          gridTemplateColumns: "repeat(3, 1fr)",
          // width: "calc(100% - 10%)",

          // marginLeft: "1%",
          // marginRight: "1%",
          maxWidth: "90%", // Instead of calc
          margin: "0 auto", // Centers it
          marginTop: 4,
        },
      }}
    >
      {itemData.map((item) => (
        <Box
          key={item.title}
          sx={{
            position: "relative",
            overflow: "hidden",
            boxShadow: 3,
            aspectRatio: "4/3",
            // Rounded corners only on desktop
            borderRadius: {
              xs: 0,
              md: 2,
            },
            "&:hover": {
              transform: "translateY(-4px)",
              transition: "transform 0.3s ease",
            },
          }}
        >
          <img
            src={item.img}
            alt={item.title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
          <Box
            sx={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              background:
                "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0) 100%)",
              color: "white",
              padding: { xs: 2, sm: 3 },
              pt: 4,
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                fontSize: { xs: "1rem", sm: "1.1rem" },
                mb: 0.5,
              }}
            >
              {item.title}
            </Typography>
            <Typography
              variant="body2"
              sx={{
                opacity: 0.9,
                fontSize: { xs: "0.875rem", sm: "0.9rem" },
                lineHeight: 1.4,
              }}
            >
              {item.description}
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
};

export default PrintingPortfolioGallery;
