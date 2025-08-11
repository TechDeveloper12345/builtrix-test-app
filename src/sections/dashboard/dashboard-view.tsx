import React, { useEffect, useState } from 'react';

/* import api from '../api/dashboard'; */
import MonthlyChart from './view/monthly-chart';
import FiltersBar from './view/filter-bar';
import DailyChart from './view/daily-chart';
/* 
import FifteenMinChart from './view/minute-chart';
*/
import PieChartWidget from './view/pie-chart';
import MapComponent from './view/map-widget';
import { Typography } from '@mui/material';
import FifteenMinChart from './view/minute-chart';
import { handleApiError } from 'src/utils/helperFunction';
import { fetchMapInfo, fetchPieChartData, getMinuteChartData, getSmartMeterData } from 'src/service/apiService';


const DashboardPage: React.FC = () => {
    const [buildings, setBuildings] = useState([]);
    const [buildingNames, setBuildingNames] = useState([]);
    const [selectedCpe, setSelectedCpe] = useState(null);
    const [year, setYear] = useState(2023);
    const [selectedMonth, setSelectedMonth] = useState<string | null>(null);
    const [selectedDay, setSelectedDay] = useState<string | null>(null);
    const [smartMeterData, setSmartMeterData] = useState<any[]>([]);
    const [dailyData, setDailyData] = useState<any[]>([]);
    const [pieChartData, setPieChartData] = useState<any[]>([]);
    const [minuteChartData, setMinuteChartData] = useState<any[]>([]);  

    const fetchSmartMeterData = async () => {
        try {
            const response = await getSmartMeterData(selectedMonth ? parseInt(selectedMonth) : 1, year);
            if (response.status === 200) {
                console.log("Smart Meter Data:", response.data);
                setSmartMeterData(response.data.data);
                setDailyData(response.data.days);
                setYear(response.data.year);
            }
        } catch (error) {
            handleApiError(error, "Failed to fetch buildings");
        }
    }

    const fetchMapData = async () => {
        try {
            const response = await fetchMapInfo();
            if (response.status === 200) {
                console.log("Map Data:", response.data);
                setBuildings(response.data.data);
                setBuildingNames(response.data.data.map((item:any) =>({
                    cpe: item.cpe,
                    name: item.buildingName
                }) ));
                
            } else {
                console.error("Failed to fetch map data");
            }
        } catch (error) {
            handleApiError(error, "Failed to fetch map data");
        }
    }

    const getPieChartData = async () =>{
        try {
            const response = await fetchPieChartData();
            if(response.status === 200){
                setPieChartData(response.data);
            }
        } catch (error) {
            console.log(error);
            handleApiError(error, "Failed to fetch map data");

        }
    }

    const fetchMinuteChartData = async () => {
        try {
            const response = await getMinuteChartData(selectedDay ? parseInt(selectedDay) : 1, selectedMonth ? parseInt(selectedMonth) : 1, year);

            if(response.status === 200) {
                // Assuming the response data is structured correctly
                setMinuteChartData(response.data);
            }
        } catch (error) {
            console.log(error);
            handleApiError(error, "Failed to fetch minute chart data");
            
        }
    }
    useEffect(() => {
        try {
            fetchMapData();
            getPieChartData()
            
        } catch (error) {
            console.log(error);
        }
    }, [])

    useEffect(() => {
        try {
            fetchSmartMeterData();
            // setBuildings(response.data);
            fetchMinuteChartData()
        } catch (error) {
            console.log(error)
        }
    }, [selectedMonth, year, selectedDay]);


    // Helper to get month name from number (1-based)
    const getMonthName = (monthNumber: string | null) => {
        if (!monthNumber) return "";
        const monthIndex = parseInt(monthNumber, 10) - 1;
        const monthNames = [
            "January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
        ];
        return monthNames[monthIndex] || "";
    };

    return (

        <div className="dashboard-grid">
            <div className="map-row">
                <Typography variant='h3' my={2}>Building metadata</Typography>
                <MapComponent locations={buildings} />
            </div>

            <FiltersBar
                year={year}
                setYear={setYear}
            />

            <div className="charts-row">
                <Typography variant='h3' my={2} mt={5}> Aggregated data of energy consumption</Typography>
                <MonthlyChart
                    data={smartMeterData}
                    onBarClick={m => { setSelectedMonth(m) }}
                />

                <Typography variant='h5' my={2} mt={5}>
                    {selectedMonth ? `Selected Month: ${getMonthName(selectedMonth)}` : ""}
                </Typography>
                <DailyChart
                    data={dailyData}
                    onDayClick={day => { setSelectedDay(day)}}
                />
                <Typography variant='h5' my={2} mt={5}>
                    {selectedMonth && selectedDay && year
                    ? `Date: ${selectedDay} ${getMonthName(selectedMonth)} ${year}`
                    : ""}
                </Typography>
                <FifteenMinChart minuteChartData={minuteChartData} />
            </div>

            <div className="pie-row">
                 <Typography variant='h3' my={2} mt={5}> Energy Source Breakdown</Typography>
                 
                <PieChartWidget pieChartData={pieChartData} year={year} />
            </div>
        </div >
    );
}

export default DashboardPage;
