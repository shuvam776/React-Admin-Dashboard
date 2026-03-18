import { Box, Typography } from "@mui/material";

const Header = ({title, subtitle}) => (
  <div>
    <Typography variant="h2" fontWeight="bold" sx={{color: "white"}}>{title}</Typography>
    <Typography variant="h5" sx={{color: "white"}}>{subtitle}</Typography>
    <Box sx={{border: "1px solid gray", width: "100%"}}></Box>
  </div>
);
export default Header;
