import React from 'react'
import {Header, StackedChart} from '../../components';

const Stacked = () => {
  return (
    <div className="mt-20 md:mt-8 pt-6 bg-white rounded-3xl">
                  <Header category="Stacked Chart" title="Revenue Breakdown" />
                  <div className="w-full">
                    <StackedChart />

                  </div>
    </div>              
  )
}

export default Stacked