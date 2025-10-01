import React from 'react';
import { Line, LineChart, XAxis, YAxis } from 'recharts';

const resultData = [
  {
    "id": 1,
    "name": "Rahim",
    "physics": 85,
    "chemistry": 78,
    "math": 90,
    "total": 253
  },
  {
    "id": 2,
    "name": "Karim",
    "physics": 72,
    "chemistry": 80,
    "math": 75,
    "total": 227
  },
  {
    "id": 3,
    "name": "Ayesha",
    "physics": 95,
    "chemistry": 92,
    "math": 88,
    "total": 275
  },
  {
    "id": 4,
    "name": "Hasan",
    "physics": 60,
    "chemistry": 65,
    "math": 70,
    "total": 195
  },
  {
    "id": 5,
    "name": "Nadia",
    "physics": 88,
    "chemistry": 91,
    "math": 84,
    "total": 263
  },
  {
    "id": 6,
    "name": "Imran",
    "physics": 75,
    "chemistry": 68,
    "math": 80,
    "total": 223
  },
  {
    "id": 7,
    "name": "Farzana",
    "physics": 90,
    "chemistry": 89,
    "math": 93,
    "total": 272
  },
  {
    "id": 8,
    "name": "Sakib",
    "physics": 82,
    "chemistry": 77,
    "math": 79,
    "total": 238
  },
  {
    "id": 9,
    "name": "Mitu",
    "physics": 68,
    "chemistry": 72,
    "math": 74,
    "total": 214
  },
  {
    "id": 10,
    "name": "Tania",
    "physics": 92,
    "chemistry": 85,
    "math": 87,
    "total": 264
  }
]

const ResultChart = () => {
    return (
        <div>
            <LineChart width={800} height={500} data={resultData}>
                <XAxis dataKey='name'></XAxis>
                <YAxis></YAxis>
            <Line dataKey="math"></Line>
            <Line dataKey={'chemistry'} stroke='red'></Line>
            </LineChart>
        </div>
    );
};

export default ResultChart;