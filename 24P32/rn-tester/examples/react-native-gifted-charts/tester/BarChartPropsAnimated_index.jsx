
import { NavigationContainer, Page } from "./navitagiton"
import BarChartPropsAnimated_500 from './BarChartPropsAnimated_500';
import BarChartPropsAnimated_1000 from './BarChartPropsAnimated_1000';
import BarChartPropsAnimated_3500 from './BarChartPropsAnimated_3500';
import BarChartPropsAnimated_no from './BarChartPropsAnimated_no';


export const BarChartPropsAnimatedDemo = () => {
  return (
          <NavigationContainer>

            <Page name="BarChartPropsAnimated_no">
              <BarChartPropsAnimated_no />
            </Page>

            <Page name="BarChartPropsAnimated_500">
              <BarChartPropsAnimated_500 />
            </Page>
            
            <Page name="BarChartPropsAnimated_1000">
              <BarChartPropsAnimated_1000 />
            </Page>

            <Page name="BarChartPropsAnimated_3500">
              <BarChartPropsAnimated_3500 />
            </Page>

          </NavigationContainer>
  )
}