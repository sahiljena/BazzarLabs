import { BarChart, XAxis } from 'react-native-svg-charts';
import { Text as SVGText, G, Line } from 'react-native-svg';
import { View } from 'react-native';
import { lightColors } from '@rneui/themed';

interface BarData {
    value: number;
    label: string;
    svg?: any;
}

interface Props {
    data: BarData[];
    barWidth?: number;
}

export const FinancialBarChart = ({ data, barWidth = 10 }: Props) => {
    const barData = data.map(item => item.value); // Extract values for the chart
    const xLabels = data.map(item => item.label); // Extract labels for the x-axis

    const contentInset = { top: 20, bottom: 20 };

    const Labels = ({ x, y, bandwidth, data }: any) => (
        <G>
            {data.map((value: number, index: number) => (
                <SVGText
                    key={index}
                    x={x(index) + bandwidth / 2}
                    y={value < 0 ? y(value) + 15 : y(value) - 10}
                    fontSize={10}
                    fill={value > 0 ? lightColors.primary : lightColors.error}
                    fontWeight={500}
                    alignmentBaseline="middle"
                    textAnchor="middle">
                    {value}
                </SVGText>
            ))}
        </G>
    );

    const ZeroLine = ({ y }: any) => (
        <Line
            x1="0"
            x2="100%"
            y1={y(0)}
            y2={y(0)}
            stroke={lightColors.grey4 || '#ccc'}
            strokeWidth={1}
        />
    );

    const minValue = Math.min(...barData, 0);
    const maxValue = Math.max(...barData, 0);

    return (
        <View style={{ flex: 1, paddingVertical: 10 }}>
            <BarChart
                style={{ height: 200 }}
                data={barData}
                svg={{ fill: lightColors.primary }}
                contentInset={contentInset}
                spacingInner={0.8}
                animate
                yMin={minValue}
                yMax={maxValue}
                gridMin={0}
                gridMax={maxValue}>
                <ZeroLine />
                <Labels />
            </BarChart>

            <XAxis
                style={{ marginTop: 10 }}
                data={barData} // Use the values for positioning the labels
                formatLabel={(value, index) => xLabels[index]} // Format labels from xLabels array
                contentInset={{ left: 30, right: 30 }}
                svg={{ fontSize: 10, fill: lightColors.primary }}
            />
        </View>
    );
};
