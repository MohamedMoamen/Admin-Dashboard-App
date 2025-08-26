import React from 'react'
import {Header,LineChart} from '../../components';
const Line = () => {
  return (
    <div className="mt-20 md:mt-8 pt-6 bg-white rounded-3xl">
      <Header category="Line Chart" title="Inflation Rate" />
      <div className="w-full">
        <LineChart />
      </div>

    </div>
  )
}

export default Line