import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend, Brush, LineChart, Line } from 'recharts';
interface MonthlyDataItem {
    month: string;
    [key: string]: number | string;
}

interface MonthlyChartProps {
    data: MonthlyDataItem[];
    onBarClick?: (key: string) => void;
}
const MonthlyChart = ({ data, onBarClick }: MonthlyChartProps) => {
    const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7f50', '#8dd1e1', '#d0ed57'];
    return (
        <ResponsiveContainer width="100%" height={300} style={{ marginTop: '30px' }}>
            <BarChart data={data} margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                {data.length > 0 &&
                    Object.keys(data[0])
                        .map((key, index) => (
                            <Bar
                                key={key}
                                dataKey={key}
                                stackId="a"
                                fill={COLORS[index % COLORS.length]}
                                onClick={(_, barIndex) => {
                                    // Only trigger for the main data bar, not for 'month' key
                                    if (onBarClick && key !== 'month') {
                                        // barIndex is 0-based, add 1 for 1-based month index
                                        onBarClick((barIndex + 1).toString());
                                    }
                                }}
                            />
                        ))}
                <Brush dataKey="month" height={40} stroke="#8884d8">
                    <LineChart data={data}>
                        <Line
                            type="monotone"
                            dataKey="total"
                            stroke="#8884d8"
                            dot={false}
                        />
                    </LineChart>
                </Brush>
            </BarChart>
        </ResponsiveContainer>
    );
};

export default MonthlyChart;
