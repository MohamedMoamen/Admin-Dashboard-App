import React from 'react'
import {Header} from '../../components';
import {ChartComponent,SeriesCollectionDirective,SeriesDirective,Inject,SplineAreaSeries,DateTime,Legend} from '@syncfusion/ej2-react-charts';
import { areaCustomSeries,areaPrimaryXAxis,areaPrimaryYAxis } from '../../data/dummy';

const Area = () => {
  return (
    <div className="mt-20 md:mt-8 pt-6 bg-white rounded-3xl">
          <Header category="Area Chart" title="Inflation Rate In Percentage" />
          <div className="w-full">
            <ChartComponent id="area-chart" height="420px" primaryXAxis={areaPrimaryXAxis} primaryYAxis={areaPrimaryYAxis}
                                chartArea={{border:{width:0}}} 
                                // background={currentMode==='Dark'?'#33373E':'#fff'}
                                >
                    <Inject services={[SplineAreaSeries,DateTime,Legend]}/>
                    <SeriesCollectionDirective>
                        {areaCustomSeries.map((item,index)=>
                        <SeriesDirective key={index} {...item} />)}
                    </SeriesCollectionDirective>
            
                </ChartComponent>
            

          </div>
          
    
    </div>
  )
}

export default Area