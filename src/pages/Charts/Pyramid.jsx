import React from 'react'
import {Header} from '../../components';
import { AccumulationChartComponent, AccumulationSeriesCollectionDirective, AccumulationSeriesDirective, Inject, AccumulationLegend, AccumulationDataLabel, AccumulationTooltip, PyramidSeries, AccumulationSelection } from '@syncfusion/ej2-react-charts';
import { PyramidData } from '../../data/dummy';
const Pyramid = () => {
  return (
    <div className="mt-20 md:mt-8 pt-6 bg-white rounded-3xl">
              <Header category="Pyramid Chart" title="Food Comparison Chart" />
              <div className="w-full">
                <AccumulationChartComponent
                       id="pyramid-chart"
                       legendSettings={{ background: 'white' }}
                       tooltip={{ enable: true }}
                     >
                   <Inject services={[AccumulationDataLabel, AccumulationTooltip, PyramidSeries, AccumulationLegend, AccumulationSelection]} />
                   <AccumulationSeriesCollectionDirective>
                          <AccumulationSeriesDirective
                            name="Food"
                            dataSource={PyramidData}
                            xName="x"
                            yName="y"
                            type="Pyramid"
                            width="45%"
                            height="80%"
                            gapRatio={0.03}
                            explode
                            emptyPointSettings={{ mode: 'Drop', fill: 'red' }}
                            dataLabel={{
                            visible: true,
                            position: 'Inside',
                            name: 'text',
                            }}
                          />
                   </AccumulationSeriesCollectionDirective>
                 </AccumulationChartComponent>
              </div>
    </div>          
  )
}

export default Pyramid