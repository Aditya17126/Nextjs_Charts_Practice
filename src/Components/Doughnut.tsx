

import { Chart as ChartJS, ArcElement, Legend, Tooltip } from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

interface DoughnutChartProps {
    data: number[];
    labels: string[];
    colors?: string[];
}

export const DoughnutChart = ({data , labels, colors} : DoughnutChartProps) =>{
  
    const chartData = {
        labels : labels,
        datasets : [
            {
                data : data,
                backgroundColor : colors || [
                    '#0e639c',
                    '#b7daf099',
                ],
                borderWidth : 1,
            }
        ]
    }

    const options = {
        responsive : true,
        plugins : {
            legend : {
                display : false,
            },
            tooltip : {
                enabled : true,
            }
        }
    }

    return <Doughnut data={chartData} options={options} />
}