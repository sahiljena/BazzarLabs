import {
    useOCR,
    RECOGNIZER_EN_CRNN_512,
    RECOGNIZER_EN_CRNN_256,
    RECOGNIZER_EN_CRNN_128,
    DETECTOR_CRAFT_800,
} from 'react-native-executorch';
import { useMutation } from '@tanstack/react-query';
import { useMemo, useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { getGeminiResponse } from '@/apis';
import { parseGeminiResponse } from '@/utils/gemini-json-parser';
import { router } from 'expo-router';
import { alertPopupRef } from '@/components/alert-popup';

export const useGetPortfolioFromImg = () => {
    const { downloadProgress, forward, isReady, error } = useOCR({
        detectorSource: DETECTOR_CRAFT_800,
        recognizerSources: {
            recognizerLarge: RECOGNIZER_EN_CRNN_512,
            recognizerMedium: RECOGNIZER_EN_CRNN_256,
            recognizerSmall: RECOGNIZER_EN_CRNN_128,
        },
        language: 'en',
    });

    console.log('use ocr', isReady, downloadProgress);

    const [loading, setLoading] = useState(false);
    const [images, setImages] = useState<ImagePicker.ImagePickerResult>();
    const [step, setStep] = useState<number>(0);

    const [isAddFromScreenshotVisible, setIsAddFromScreenshotVisible] = useState(false);

    const handlePickDocument = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            aspect: [1, 1],
            quality: 0,
            allowsMultipleSelection: true,
        });
        setImages(result);
        setIsAddFromScreenshotVisible(true);
    };

    const { mutateAsync: getPortfolioFromImg } = useMutation<any, Error, string>({
        mutationFn: (prompt: string) => getGeminiResponse(prompt),
    });

    const handleAddFromScreenshot = async () => {
        setStep(0);
        try {
            setLoading(true);
            let ocrResults = [''];

            ocrResults = await Promise.all(
                images?.assets?.map(async asset => {
                    const ocrResult = await forward(asset.uri);
                    return ocrResult?.map(block => block.text).join('\n');
                }) ?? [],
            );
            setStep(1);
            const prompt = `
                BELOW IS THE OCR RESULT OF THE SCREENSHOT OF THE PORTFOLIO
                THERE ARE STOCK NAMES, GET THERE SYMBOLS FROM THE INTERNET, REMOVE .NS FROM THE SYMBOLS
                ${ocrResults.join('\n')}
                EXAMPLE OCR RESPONSE IS 
                " Ather Energy
                {13,809.20
                46 shares
                (714,766.00] "
                HERE 'ATHER ENEGRY' is stock name
                13,809 is current Value
                46 Shares is quantity
                714,766.00 is total invested, which is slightly wrong, because its 14,766.0, so remove the first number;

                EXAMPLE RESPONSE 
                [
                    {
                        symbol:'ATHERENERG',
                        quantity:46,
                        totalInvested:14766

                    }
                ]

                SIMILARLY DO FOR ALL, INCLUDING THE EXAMPLE IF THERE IS A STOCK NAMED ATHER
                
                RETURN THE JSON RESPONSE IN THE FOLLOWING FORMAT
                [
                    {
                        "symbol": "string",
                        "quantity": "number",
                        "totalInvested": "number",
                    }
                    ...
                ]
                JUST THE JSON RESPONSE NO OTHER TEXT
            `;
            if (ocrResults.length > 0) {
                const geminiResponse = await getPortfolioFromImg(prompt);
                const portfolioData = parseGeminiResponse(
                    geminiResponse?.candidates?.[0]?.content?.parts?.[0]?.text,
                );
                setStep(2);
                setLoading(false);
                setIsAddFromScreenshotVisible(false);
                setTimeout(() => {
                    router.push({
                        pathname: '/portfolio/add-from-screenshot',
                        params: {
                            portfolioData: JSON.stringify(portfolioData),
                        },
                    });
                }, 600);
            } else {
                setStep(-1);
            }
        } catch {
            alertPopupRef.current?.show({
                title: '',
                message: 'Error Reading ScreenShot',
                type: 'error',
                timeout: 2000,
            });
            setStep(-1);
            setLoading(false);
        }
    };

    const statusMessage = useMemo(() => {
        if (step === 0) {
            return 'Analyzing the screenshot 📸 ...';
        } else if (step === 1) {
            return 'OCR results are being processed 🧑‍🔬 ...';
        } else if (step === 2) {
            return 'Redirecting to portfolio addition... 🚪';
        } else if (step === -1) {
            return 'Failed to process the screenshot 🚫';
        }
    }, [step]);

    return {
        handlePickDocument,
        handleAddFromScreenshot,
        isAddFromScreenshotVisible,
        loading,
        images,
        setIsAddFromScreenshotVisible,
        statusMessage,
        modelDownloadProgress: downloadProgress,
        isReady,
        modelError: error,
    };
};
