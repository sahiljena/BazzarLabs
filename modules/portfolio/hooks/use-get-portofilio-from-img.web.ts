import { useMutation } from '@tanstack/react-query';
import { useMemo, useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { getGeminiResponse } from '@/apis';
import { parseGeminiResponse } from '@/utils/gemini-json-parser';
import { router } from 'expo-router';
import { alertPopupRef } from '@/components/alert-popup';

export const useGetPortfolioFromImg = () => {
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
        modelDownloadProgress: 0,
        isReady: true,
        modelError: null,
    };
};
