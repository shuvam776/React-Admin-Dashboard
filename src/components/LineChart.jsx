import { Box } from "@mui/material";
import MuiLineChart from "@mui/material/LineChart";
import Line from "@mui/material/Line";
import XAxis from "@mui/material/XAxis";
import YAxis from "@mui/material/YAxis";
import CartesianGrid from "@mui/material/CartesianGrid";
import Tooltip from "@mui/material/Tooltip";
import ResponsiveContainer from "@mui/material/ResponsiveContainer";
import Header from "./Header";

const LineChart = () => (
    <div>
        <ResponsiveContainer width="100%" height="100%">
            <MuiLineChart data={[{ x: 1, y: 2 }, { x: 2, y: 3 }, { x: 3, y: 4 }]}>
                <CartesianGrid />
                <XAxis dataKey="x" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="y" stroke="#8884d8" />
            </MuiLineChart>
        </ResponsiveContainer>
    </div>
);

export default LineChart;