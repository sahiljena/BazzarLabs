import { useEffect, useState } from "react";
import { Audio } from "expo-av";


const paymentSuccessSoundSource = require('@/assets/audio/payment-success.mp3');
const portfolioNegativeSoundSource = require('@/assets/audio/portfolio-negative.mp3');


export const usePlayAudio = () => {
    const [sound, setSound] = useState<Audio.Sound | null>(null);

    const audioType = {
        paymentSuccess: paymentSuccessSoundSource,
        portfolioNegative: portfolioNegativeSoundSource
    }

    const playAudio = async ({audioPlayType}: {audioPlayType: 'paymentSuccess' | 'portfolioNegative'}) => {
        const { sound } = await Audio.Sound.createAsync(audioType?.[audioPlayType]);
        setSound(sound);
        await sound.playAsync();
    }

    useEffect(() => {
        return sound
      ? () => {
          sound.unloadAsync();
        }
      : undefined;
    }, [sound]);

    return {
        playAudio
    }
}