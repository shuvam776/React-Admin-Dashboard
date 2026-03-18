import { ResponsiveLine } from "@nivo/line";

const data = [
  {
    id: "japan",
    data: [
      { x: "plane", y: 11 },
      { x: "train", y: 22 },
      { x: "bus", y: 82 },
      { x: "car", y: 49 },
    ],
  },
  {
    id: "france",
    data: [
      { x: "plane", y: 121 },
      { x: "train", y: 134 },
      { x: "bus", y: 185 },
      { x: "car", y: 191 },
    ],
  },
];

const LineChart = () => {
  return (
    <ResponsiveLine
      data={data}

      margin={{ top: 40, right: 40, bottom: 50, left: 50 }}

      xScale={{ type: "point" }}
      yScale={{ type: "linear", min: "auto", max: "auto" }}

      axisBottom={{
        legend: "Transport",
        legendOffset: 30,
        legendPosition: "middle",
      }}

      axisLeft={{
        legend: "Count",
        legendOffset: -40,
        legendPosition: "middle",
      }}

      colors={{ scheme: "nivo" }}

      pointSize={8}

      legends={[
        {
          anchor: "bottom-right",
          direction: "column",
          translateX: 80,
          itemWidth: 80,
          itemHeight: 20,
          symbolSize: 12,
        },
      ]}
    />
  );
};

export default LineChart;