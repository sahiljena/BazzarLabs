import { View, Text, Button } from 'react-native';
import React from 'react';

import { LLAMA3_2_1B_SPINQUANT, LLAMA3_2_1B_TOKENIZER, useLLM } from 'react-native-executorch';

const BrainStormAI = () => {
    const { downloadProgress, isGenerating, isModelReady, generate } = useLLM({
        modelSource: LLAMA3_2_1B_SPINQUANT,
        tokenizerSource: LLAMA3_2_1B_TOKENIZER,
    });

    const handleGenerate = async () => {
        const prompt =
            'YOU ARE FINANCIAL ADVISOR OF INDIAN STOCK MARKET, CAN YOU SUGGEST CHANGES IN MY PORTFOLIO BASED ON MY STOCK DATA? ';
        try {
            const response = await generate(prompt);
            console.log('Llama says:', response);
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <View>
            <Text>BrainStormAI</Text>
            <Text>{downloadProgress}</Text>
            <Text>{JSON.stringify(isGenerating)}</Text>
            <Text>{JSON.stringify(isModelReady)}</Text>
            <Button onPress={handleGenerate} title="Generate" />
        </View>
    );
};

export default BrainStormAI;
