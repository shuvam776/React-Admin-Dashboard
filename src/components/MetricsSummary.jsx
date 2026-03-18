import { Box, Typography } from "@mui/material";

const MetricsSummary = () => (
  <Box sx={{ bgcolor: "black", border: "1px solid gray", p: 2 }}>
    <Typography variant="body2" sx={{ color: "gray" }}>SUMMARY</Typography>
    <Typography variant="h4" sx={{ color: "white" }}>1,000</Typography>
    <Typography variant="caption" sx={{ color: "orange" }}>+10%</Typography>
  </Box>
);

export default MetricsSummary;
