import { ResponsivePie } from "@nivo/pie";
import { mockPieData as data } from "../data/mockData";

const PieChart = () => {
    return (
        <ResponsivePie
            data={data}
            innerRadius={0.5}
            cornerRadius={3}
            borderColor={{
                from: "color",
                modifiers: [["darker", 0.2]],
            }}
            theme={{
                legends: {
                    text: {
                        fill: "white",
                    },

                },
            }}
            colors={{ scheme: "paired" }}
            width={600}
            height={600}
            margin={{ top: 60, right: 0, bottom: 80, left: 100 }}
        />
    );
};

export default PieChart;