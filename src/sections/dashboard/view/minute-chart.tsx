import React from "react";
import { useActionData } from "react-router-dom";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Brush,
    Legend,
    ResponsiveContainer,
} from "recharts";

const LINE_COLORS = [
    "#00bfff", // Building A
    "#ff7300", // Building B
    "#8884d8", // Building C
    "#82ca9d", // Building D
    "#ffc658", // Building E
    "#d62728", // extra fallback color if needed
];
const MinuteChart = ({minuteChartData}: {minuteChartData: any[]}) => {

    const lineKeys = minuteChartData.length > 0 ?  Object.keys(minuteChartData[0]).filter(k => k !== "time") : [];

    return (
        <ResponsiveContainer width="100%" height={400} style={{ marginTop: '30px' }}>
            <LineChart
                data={minuteChartData}
                margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
            >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" minTickGap={20} />
                <YAxis />

                {lineKeys.map((key, index) => (
                    <Line
                        key={key}
                        type="monotone"
                        dataKey={key}
                        stroke={LINE_COLORS[index % LINE_COLORS.length]}
                        activeDot={{ r: 8 }}
                        dot={false} // optional: smoother look
                    />
                ))}
                <Brush dataKey="time" height={30} stroke="#8884d8" />
            </LineChart>
        </ResponsiveContainer>
    );
};

export default MinuteChart;