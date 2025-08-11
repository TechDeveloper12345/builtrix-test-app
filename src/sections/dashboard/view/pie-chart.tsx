import React from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Legend,
} from "recharts";

const COLORS_BAR = ["#4CAF50", "#FF9800", "#CDDC39"]; // Green, Orange, Yellow
const COLORS_PIE_GREEN = ["#60c659", "#4da64d", "#218838"];
const COLORS_PIE_ORANGE = ["#ffcc80", "#ff9800", "#e65100"];
const COLORS_PIE_YELLOW = ["#d4e157", "#c0ca33", "#afb42b"];

// Example Bar Chart Data

// Example Pie Chart Data
const dataPie1 = [
    { name: "Solar", value: 18.6 },
    { name: "Eólica", value: 10.04 },
    { name: "Biomassa", value: 60.75 },
    { name: "Hidro", value: 10.61 },
];

const dataPie2 = [
    { name: "Petróleo", value: 0.99 },
    { name: "Nuclear", value: 0.66 },
    { name: "Carvão", value: 6.43 },
    { name: "Gás", value: 91.92 },
];

const dataPie3 = [
    { name: "Hidrelétrica", value: 100 },
];

const BuildingConsumptionChart = ({pieChartData, year} : {pieChartData  :any, year  : number}) => {
    console.log("Pie Chart Data:", pieChartData);
    return (
        <div
            style={{
                display: "flex",
                gap: "20px",
                alignItems: "center",
                marginTop: "50px",
            }}
        >
            {/* Left Bar Chart */}
            <ResponsiveContainer width="35%" height={300}>
                <BarChart data={pieChartData.dataBar}
                    margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                >
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="percent">
                        {pieChartData.dataBar && pieChartData?.dataBar.map((entry:unknown, index:number) => (
                            <Cell key={`cell-${index}`} fill={COLORS_BAR[index]} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>

            {/* Right Donut Charts */}
            <div
                style={{
                    display: "flex",
                    flexDirection: "row",
                    gap: "30px",
                    justifyContent: "center",
                }}
            >
                {/* First Pie */}
                <ResponsiveContainer width={250} height={250}>
                    <PieChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                        <Pie
                            data={pieChartData.dataPie1}
                            dataKey="percent"
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            label
                            labelLine={false}
                        >
                            {pieChartData.dataPie1 && pieChartData?.dataPie1.map((entry:unknown, index:number) => (
                                <Cell key={`cell-${index}`} fill={COLORS_PIE_GREEN[index % COLORS_PIE_GREEN.length]} />
                            ))}
                        </Pie>
                        <text
                            x="50%"
                            y="50%"
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fontSize={14}
                            fontWeight="bold"
                        >
                            {/* Example: show total percent or a label */}
                            {pieChartData.centerText1 || "Renewable "}
                        </text>
                    </PieChart>
                </ResponsiveContainer>

                {/* Second Pie */}
                <ResponsiveContainer width={250} height={250}>
                    <PieChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                        <Pie
                            data={pieChartData.dataPie2}
                            dataKey="percent"
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            label
                            labelLine={false}
                        >
                            {pieChartData.dataPie2 && pieChartData.dataPie2.map((entry:unknown, index:number) => (
                                <Cell key={`cell-${index}`} fill={COLORS_PIE_ORANGE[index % COLORS_PIE_ORANGE.length]} />
                            ))}
                        </Pie>
                        <text
                            x="50%"
                            y="50%"
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fontSize={14}
                            fontWeight="bold"
                        >
                            {pieChartData.centerText2 || "Non Renewable"}
                        </text>
                    </PieChart>
                </ResponsiveContainer>

                {/* Third Pie */}
                <ResponsiveContainer width={250} height={250}>
                    <PieChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                        <Pie
                            data={pieChartData.dataPie3}
                            dataKey="percent"
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            label
                            labelLine={false}
                        >
                            {dataPie3.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS_PIE_YELLOW[index % COLORS_PIE_YELLOW.length]} />
                            ))}
                        </Pie>
                        <text
                            x="50%"
                            y="50%"
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fontSize={14}
                            fontWeight="bold"
                        >
                            {pieChartData.centerText3 || "Unknown"}
                        </text>
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

export default BuildingConsumptionChart;
