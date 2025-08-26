import React from 'react'
import {Header} from '../../components';
import { ChartComponent, SeriesCollectionDirective, SeriesDirective, Inject, ColumnSeries, Category, Tooltip, Legend, RangeColorSettingsDirective, RangeColorSettingDirective } from '@syncfusion/ej2-react-charts';
import { colorMappingData, ColorMappingPrimaryXAxis, ColorMappingPrimaryYAxis, rangeColorMapping } from '../../data/dummy';
const ColorMapping = () => {
  return (
    <div className="mt-20 md:mt-8 pt-6 bg-white rounded-3xl">
              <Header category="Color Mappping Chart" title="USA CLIMATE - WEATHER BY MONTH" />
              <div className="w-full">
                <ChartComponent
                          id="colormapping-chart"
                          primaryXAxis={ColorMappingPrimaryXAxis}
                          primaryYAxis={ColorMappingPrimaryYAxis}
                          chartArea={{ border: { width: 0 } }}
                          legendSettings={{ mode: 'Range', background: 'white' }}
                          tooltip={{ enable: true }}
                        >
                     <Inject services={[ColumnSeries, Tooltip, Category, Legend]} />
                     <SeriesCollectionDirective>
                              <SeriesDirective
                                dataSource={colorMappingData[0]}
                                name="USA"
                                xName="x"
                                yName="y"
                                type="Column"
                                cornerRadius={{
                                topLeft: 10,
                                topRight: 10,
                                }}
                              />
                     </SeriesCollectionDirective>
                     <RangeColorSettingsDirective>
                       {rangeColorMapping.map((item, index) => <RangeColorSettingDirective key={index} {...item} />)}
                     </RangeColorSettingsDirective>
              </ChartComponent>

           </div>
    </div>          
  )
}

export default ColorMapping