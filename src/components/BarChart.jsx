import { useTheme } from "@mui/material";
import { ResponsiveBar } from "@nivo/bar";
import { tokens } from "../theme";
import { mockBarData as data } from "../data/mockData";

const BarChart = ({ isDashboard = false }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <ResponsiveBar
      data={data}
      keys={["hot dog", "burger", "sandwich", "kebab", "fries", "donut"]}
      indexBy="country"
      margin={{ top: 40, right: 40, bottom: 70, left: 70 }}
      padding={0.35}
      colors={{ scheme: "category10" }}

      theme={{
        axis: {
          ticks: {
            line: { stroke: colors.grey[100] },
            text: { fill: colors.grey[100] },
          },
          legend: {
            text: { fill: colors.grey[100] },
          },
        },
        legends: {
          text: { fill: colors.grey[100] },
        },
      }}

      axisBottom={{
        tickSize: 5,
        tickPadding: 6,
        tickRotation: 0,
        legend: isDashboard ? undefined : "Countries",
        legendPosition: "middle",
        legendOffset: 45,
      }}

      axisLeft={{
        tickSize: 5,
        tickPadding: 6,
        tickRotation: 0,
        legend: isDashboard ? undefined : "Food Items Sold",
        legendPosition: "middle",
        legendOffset: -55,
      }}

      borderRadius={2}
      borderColor={{
        from: "color",
        modifiers: [["darker", 1.3]],
      }}

      enableLabel={false}

      legends={[
        {
          dataFrom: "keys",
          anchor: "bottom",
          direction: "row",
          translateY: 60,
          itemsSpacing: 10,
          itemWidth: 90,
          itemHeight: 18,
          symbolSize: 14,
          itemOpacity: 0.8,
          effects: [
            {
              on: "hover",
              style: { itemOpacity: 1 },
            },
          ],
        },
      ]}
    />
  );
};

export default BarChart;