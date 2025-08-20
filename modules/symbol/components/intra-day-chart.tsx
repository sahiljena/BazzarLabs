import React, { useRef, useState, useMemo, useEffect } from 'react';
import { View, PanResponder, ActivityIndicator, TouchableOpacity } from 'react-native';
import { Svg, Path, Circle, Line, Text as TextSvg } from 'react-native-svg';
import * as scale from 'd3-scale';
import { line as d3Line, curveCardinal } from 'd3-shape';
import { IntradayData } from 'stock-nse-india/build/interface';
import { lightColors, ScreenWidth } from '@rneui/base';
import { Text } from '@rneui/themed';

export const IntradayChart = ({ data }: { data?: IntradayData }) => {
    const graphData = data?.grapthData ?? [];

    const width = 350;
    const height = 200;
    const padding = 20;

    const [cursorX, setCursorX] = useState(0);
    const [cursorY, setCursorY] = useState(0);
    const [value, setValue] = useState(graphData?.[0]?.[1] ?? 0);

    const xValues = useMemo(() => graphData?.map(([timestamp]) => timestamp) ?? [], [graphData]);
    const yValues = useMemo(() => graphData?.map(([_, price]) => price) ?? [], [graphData]);

    const [isInteracting, setIsInteracting] = useState(false);

    const xScale = useMemo(() => {
        if (xValues?.length === 0) {
            return scale
                .scaleLinear()
                .domain([0, 1])
                .range([padding, width - padding]);
        }
        return scale
            .scaleLinear()
            .domain([xValues?.[0] ?? 0, xValues?.[xValues?.length - 1] ?? 1])
            .range([padding, width - padding]);
    }, [xValues]);

    const yScale = useMemo(() => {
        if (yValues?.length === 0) {
            return scale
                .scaleLinear()
                .domain([0, 1])
                .range([height - padding, padding]);
        }
        const min = Math.min(...yValues);
        const max = Math.max(...yValues);
        return scale
            .scaleLinear()
            .domain([min * 0.95, max * 1.05])
            .range([height - padding, padding]);
    }, [yValues]);

    const lineGenerator = useMemo(
        () =>
            d3Line<[number, number]>()
                .x(([x]) => xScale?.(x))
                .y(([_, y]) => yScale?.(y))
                .curve(curveCardinal),
        [xScale, yScale],
    );

    const linePath = useMemo(() => {
        if (graphData?.length === 0) return '';
        return lineGenerator?.(graphData) ?? '';
    }, [graphData, lineGenerator]);

    const panResponder = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => false, // <- Don't capture immediately
            onMoveShouldSetPanResponder: (_, gestureState) => {
                // Only capture if it's mostly horizontal movement
                return Math.abs(gestureState.dx) > Math.abs(gestureState.dy);
            },
            onPanResponderGrant: () => {
                setIsInteracting(true);
            },
            onPanResponderMove: (_, gestureState) => {
                const x = Math.min(Math.max(padding, gestureState.moveX), width - padding);
                const timestamp = xScale?.invert?.(x);

                const i1 = xValues?.findIndex(t => t >= timestamp);
                const i0 = Math.max((i1 ?? 1) - 1, 0);
                if (i1 === -1 || i0 === i1) return;

                const [x0, y0] = graphData?.[i0] ?? [0, 0];
                const [x1, y1] = graphData?.[i1 ?? 0] ?? [0, 0];
                const t = (timestamp - x0) / (x1 - x0);
                const interpolatedY = y0 + (y1 - y0) * t;

                const accurateY = yScale?.(interpolatedY);
                setCursorX(x);
                setCursorY(accurateY ?? 0);
                setValue(interpolatedY);
            },
            onPanResponderRelease: () => {
                setIsInteracting(false);
            },
            onPanResponderTerminate: () => {
                setIsInteracting(false);
            },
        }),
    ).current;

    useEffect(() => {
        if (!graphData || graphData.length === 0) return;

        const [lastX, lastY] = graphData[graphData.length - 1];
        setCursorX(xScale(lastX));
        setCursorY(yScale(lastY));
        setValue(lastY);
    }, [graphData, xScale, yScale]);

    if (!graphData || graphData?.length === 0) {
        return (
            <View
                style={{
                    height: 200,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: lightColors.grey5,
                }}>
                <ActivityIndicator />
                <Text>Loading interaday graph...</Text>
            </View>
        );
    }

    return (
        <View>
            <View {...panResponder?.panHandlers}>
                <Svg width={ScreenWidth} height={height}>
                    <Path d={linePath} fill="none" stroke="#2098dc" strokeWidth={1} />
                    <Line
                        x1={cursorX}
                        x2={cursorX}
                        y1="0"
                        y2={height}
                        stroke="gray"
                        strokeDasharray={[4, 4]}
                    />
                    <Circle cx={cursorX} cy={cursorY} r={4} fill="blue" />
                    <TextSvg x={cursorX + 5} y={cursorY - 10} fontSize="12" fill="black">
                        ₹{value?.toFixed?.(2)}
                    </TextSvg>
                </Svg>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
                <TouchableOpacity
                    style={{
                        backgroundColor: lightColors.primary,
                        padding: 5,
                        paddingHorizontal: 8,
                        borderRadius: 8,
                    }}>
                    <Text
                        style={{
                            fontWeight: '700',
                            textAlign: 'center',
                            color: lightColors.grey5,
                        }}>
                        1D
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};
