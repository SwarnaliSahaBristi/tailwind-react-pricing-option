import React, { use } from 'react';

const MarksChart = ({marksPromise}) => {
    const marksDataRes = use(marksPromise)
    const marksData = marksDataRes.data
    
    // data processing from the chart

    const marksChartData = marksData.map(studentData=>{
        const student = {
            id: studentData.id 
            name: studentData.name
            physics: studentData.marks.physics
        }
        return student
    })
    
    return (
        <div>
            
        </div>
    );
};

export default MarksChart;