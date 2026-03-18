import { Box } from "@mui/material";
import Header from "../../components/Header";
import PieChart from "../../components/PieChart";

const Pie = () => (
  <Box>
    <Header title="Pie Chart" subtitle="Simple Pie Chart" />
    <Box height="75vh" position="relative">
      <PieChart />
    </Box>
  </Box>
)
export default Pie;
