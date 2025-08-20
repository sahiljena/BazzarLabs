import { nseIndia } from "@/constants/nseIndiaConstructor";
import { useEffect, useState } from "react";
import { EquityCorporateInfo } from "stock-nse-india/build/interface";

export const useCorporateInfo = (symbol: string) => {
    const [corporateInfo, setCorporateInfo] = useState<EquityCorporateInfo>();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchCorporateInfo = async (symbol: string) => {
        setIsLoading(true);
        try {
            const response = await nseIndia.getEquityCorporateInfo(symbol);
            setCorporateInfo(response);
        } catch (error) {
            setError(error as string);
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        fetchCorporateInfo(symbol);
    }, [symbol]);

    return { corporateInfo, isLoading, error, fetchCorporateInfo };
};
