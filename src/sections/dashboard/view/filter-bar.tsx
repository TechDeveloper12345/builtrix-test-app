import React from 'react';
import { FormControl, InputLabel, Select, MenuItem } from '@mui/material';

type Building = {
    cpe: string;
    name: string;
};

type FiltersBarProps = {
    year: number;
    setYear: (year: number) => void;
};

const FiltersBar: React.FC<FiltersBarProps> = ({  year, setYear }) => {
    return (
        <div className="filters" style={{ display: 'flex', gap: 16, marginTop: 40 }} >
            {/* <FormControl variant="outlined" size="small" style={{ minWidth: 180 }}>
                <InputLabel id="building-select-label">Building</InputLabel>
                <Select
                    labelId="building-select-label"
                    value={selectedCpe || ''}
                    onChange={e => setSelectedCpe(e.target.value ? String(e.target.value) : null)}
                    label="Building"
                >
                    <MenuItem value=''>All Buildings</MenuItem>
                    {buildings.map(b => (
                        <MenuItem key={b.cpe} value={b.cpe}>{b.name}</MenuItem>
                    ))}
                </Select>
            </FormControl> */}

            <FormControl variant="outlined" size="small" style={{ minWidth: 120 }}>
                <InputLabel id="year-select-label">Year</InputLabel>
                <Select
                    labelId="year-select-label"
                    value={year}
                    onChange={e => setYear(Number(e.target.value))}
                    label="Year"
                >
                    {Array.from({ length: 5 }).map((_, i) => {
                        const y = 2023 - i;
                        return <MenuItem key={y} value={y}>{y}</MenuItem>
                    })}
                </Select>
            </FormControl>
        </div>
    );
}

export default FiltersBar;
