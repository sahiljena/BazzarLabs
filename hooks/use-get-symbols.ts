import { nseIndia } from '@/constants/nseIndiaConstructor';
import { useEffect, useState } from 'react';

export const useGetSymbols = () => {
    const [symbols, setSymbols] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    
    useEffect(()=>{
        const fetchSymbols = async ()=>{
            setIsLoading(true);
            const symbols = await nseIndia.getAllStockSymbols();
            setSymbols(symbols);
            setIsLoading(false);
        };
        fetchSymbols();
    }, []);

    return { symbols, isLoading };
};
