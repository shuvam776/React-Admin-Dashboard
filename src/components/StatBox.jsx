import { Box, Typography } from "@mui/material";

const StatBox = ({ title, subtitle }) => {
  return (
   <div>
    <Box>
      <Typography variant="h4" fontWeight="bold" sx={{ color: "black" }}>
        {title}
      </Typography>
      <Typography variant="h6" sx={{ color: "black" }}>
        {subtitle}
      </Typography>
    </Box>
   </div>
  );
};

export default StatBox;
