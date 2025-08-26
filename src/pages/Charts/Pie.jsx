import React from 'react'
import {Header, PieChart} from '../../components';
import { pieChartData } from '../../data/dummy';
const Pie = () => {
  return (
    <div className="mt-20 md:mt-8 pt-6 bg-white rounded-3xl">
              <Header category="Pie Chart" title="Project Cost Breakdown" />
              <div className="w-full">
                <PieChart id="chart-pie" data={pieChartData} legendVisiblity height="full" />

              </div>
    </div>          
  )
}

export default Pie