import { alertPopupRef } from "@/components/alert-popup";
import { useGetEquityDetails } from "@/hooks/use-get-equity-details";
import { CustomEquityTransaction } from "@/interface/equity-transaction";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { supabase } from "../auth/supabase";
import { useMutation } from "@tanstack/react-query";
import { queryClient } from "@/app/_layout";

interface PortfolioData {
    symbol: string;
    companyName: string;
    numberOfShares: number;
    totalInvested: number;
    currentInvestment: number;
    avgValue: number;
    lastPrice: number;
}

export const useAddToPortfolio = () => {
    const { portfolioData } = useLocalSearchParams();
    const portfolioDataParsed = JSON.parse(portfolioData as string) as CustomEquityTransaction[];
    
    const router = useRouter(); 

    const [portfolioEquityData, setPortfolioEquityData] = useState<PortfolioData[]>(portfolioDataParsed as unknown as PortfolioData[]);
    const [isLoading, setIsLoading] = useState(false);
    const [loadingMap, setLoadingMap] = useState<Record<string, boolean>>({});

    const { getEquityDetails } = useGetEquityDetails('');

    const buyEquity = async ({ symbol = '', quantity = 0, lastPrice = 0, avgValue = 0 }: { symbol?: string; quantity?: number, lastPrice?: number; avgValue?: number }) => {
        const { data, error } = await supabase.rpc("buy_symbol_balance_with_check", {
            p_symbol: symbol,
            p_quantity: quantity,
            p_expected_price: lastPrice,
            p_avg_value: avgValue,
            p_check_balance: 0,
        });
        if (error) {
            alertPopupRef.current?.show({
                title: 'Error',
                message: error.message,
                type: 'error',
                withTimeout: true,
                timeout: 10000,
            });
            return error;
        }
        return data;
    };

    const { mutateAsync: buyEquityMutation, isPending: isBuyEquityPending } = useMutation({
        mutationFn: buyEquity,
        onSuccess: (_) => {
            
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['userBalanceProfile', 'portfolio'] });
        },
    });

    const getSymbolDetails = async (): Promise<PortfolioData[]> => {
        setIsLoading(true);
        try {
            const updatedPortfolioData = await Promise.all(
                portfolioDataParsed?.map(async (symbolData) => {
                    try {
                        setLoadingMap((prev) => ({ ...prev, [symbolData.symbol]: true }));
                        const equityDetails = await getEquityDetails(symbolData?.symbol);
                        const lastPrice = equityDetails?.priceInfo?.lastPrice ?? 0;

                        const totalInvested = symbolData?.totalInvested;
                        const currentInvestment = lastPrice * symbolData.quantity;

                        setLoadingMap((prev) => ({ ...prev, [symbolData.symbol]: false }));

                        return {
                            symbol: symbolData.symbol,
                            companyName: equityDetails?.info?.companyName ?? "",
                            numberOfShares: symbolData.quantity,
                            totalInvested,
                            currentInvestment,
                            avgValue: totalInvested / symbolData.quantity,
                            lastPrice,
                        };
                    } catch {
                        alertPopupRef.current?.show({
                            title: "Error",
                            message: `Failed to fetch equity details for ${symbolData.symbol}`,
                            type: "error",
                        });
                        setLoadingMap((prev) => ({ ...prev, [symbolData.symbol]: false }));
                        return {
                            symbol: symbolData.symbol,
                            companyName: "",
                            numberOfShares: symbolData.quantity,
                            totalInvested: symbolData.totalInvested,
                            currentInvestment: 0,
                            avgValue: (symbolData?.totalInvested / symbolData?.quantity),
                            lastPrice: 0,
                        };
                    }
                }) ?? []
            );

            return updatedPortfolioData;
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        getSymbolDetails().then((data) => {
            setPortfolioEquityData(data);
        });
    }, []);

    useEffect(()=>{
        if(portfolioEquityData.length===0) setTimeout(()=>{router.back()},600)
    },[portfolioEquityData])

    const handleAddToPortfolio = async () => {
        const buySymbolsStatus = await Promise.allSettled(
            portfolioEquityData?.map((symbolData) => {
                const { symbol = '', numberOfShares = 0, lastPrice = 0, avgValue = 0 } = symbolData;
                if (lastPrice > 0) {
                    return buyEquityMutation({ quantity: numberOfShares, symbol: symbol, lastPrice, avgValue });
                }
            })
        );

    
        const allSuccess = buySymbolsStatus.every((status) => status.status === 'fulfilled');
    
       
        const updatedPortfolioData = portfolioEquityData.filter(
            (symbolData, index) => buySymbolsStatus[index].status !== 'fulfilled'
        );

        setPortfolioEquityData(updatedPortfolioData);
    
       
        if (allSuccess) {
            
        } else {
            alertPopupRef.current?.show({
                title: 'Error',
                message: 'Some equities were not added to your portfolio.',
                type: 'error',
            });
        }
    };
    

    return {
        portfolioData: portfolioEquityData,
        isLoading,
        loadingMap,
        handleAddToPortfolio,
        isBuyEquityPending
    };
};
