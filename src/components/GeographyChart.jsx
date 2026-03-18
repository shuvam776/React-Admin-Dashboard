import { useTheme } from "@mui/material";
import { ResponsiveChoropleth } from "@nivo/geo";
import { geoFeatures } from "../data/mockGeoFeatures";
import { tokens } from "../theme";
import { mockGeographyData as data } from "../data/mockData";

const GeographyChart = ({ isDashboard = false }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <ResponsiveChoropleth
      data={data}
      features={geoFeatures.features}

      margin={{ top: 0, right: 0, bottom: 0, left: 0 }}

      domain={[0, 1000000]}
      unknownColor="#555"

      label="properties.name"
      valueFormat=".2s"

      projectionScale={isDashboard ? 50 : 120}
      projectionTranslation={[0.5, 0.5]}

      borderWidth={1}
      borderColor="#fff"

      legends={
        !isDashboard && [
          {
            anchor: "bottom-left",
            direction: "column",
            translateX: 20,
            translateY: -60,
            itemWidth: 80,
            itemHeight: 16,
            itemTextColor: colors.grey[100],
            symbolSize: 12,
          },
        ]
      }
    />
  );
};

export default GeographyChart;