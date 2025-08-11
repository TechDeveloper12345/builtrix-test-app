import React, { useState, useEffect } from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
    ResponsiveContainer, Brush, AreaChart, Area,
    LineChart,
    Line
} from 'recharts';
interface DailyItem {
    day: string;
    [key: string]: number | string;
}
interface DailyChartProps {
    data: DailyItem[]
    onDayClick?: (key: string) => void;
}

const DailyChart: React.FC<DailyChartProps> = ({ data, onDayClick }: DailyChartProps) => {
    const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7f50', '#8dd1e1', '#d0ed57'];
    return (
        <ResponsiveContainer width="100%" height={300} style={{ marginTop: '30px' }}>
            <BarChart data={data} margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                {data.length > 0 &&
                    Object.keys(data[0])
                        .map((key, index) => (
                            <Bar
                                key={key}
                                dataKey={key}
                                stackId="a"
                                fill={COLORS[index % COLORS.length]}
                                activeBar={false} // disables hover effect
                                onClick={(data, index) => {
                                    if (onDayClick && data && data.payload && data.payload.day) {
                                        onDayClick(data.payload.day as string);
                                    }
                                }}
                            />
                        ))}
                <Brush dataKey="day" height={40} stroke="#8884d8">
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

export default DailyChart;
