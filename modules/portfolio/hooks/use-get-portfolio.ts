import { alertPopupRef } from "@/components/alert-popup";
import { useGetEquityDetails } from "@/hooks/use-get-equity-details";
import { usePlayAudio } from "@/hooks/use-play-audio";
import { supabase } from "@/modules/auth/supabase";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { EquityDetails } from "stock-nse-india/build/interface";

export interface PortfolioValueState {
  totalInvested: number;
  currentInvestment: number;
  totalReturns: number;
  dayReturns: number;
}

export interface PortfolioData {
  symbol: string;
  companyName: string;
  numberOfShares: number;
  totalInvested: number;
  currentInvestment: number;
  avgValue: number;
}

export interface SupabasePortfolioRow {
  symbol: string;
  quantity: number;
  avg_value: number;
}

export const useGetPortfolio = (fetchData:boolean = true) => {

    const [portfolioList, setPortfolioList] = useState<PortfolioData[]>([]);
    const [isPortfolioLoading, setIsPortfolioLoading] = useState(false);


    const [currentPortfolio, setCurrentPortfolio] = useState<PortfolioValueState>({
        totalInvested: 0,
        currentInvestment: 0,
        totalReturns: 0,
        dayReturns: 0,
    });

    const { playAudio } = usePlayAudio();


   

    const { getEquityDetails, isGetEquityDetailsPending } = useGetEquityDetails("");

    const getPortfolio = async (): Promise<SupabasePortfolioRow[]> => {
        const response = await supabase.from("Portfolio").select("*");
        if (response.error) throw response.error;
        return response.data ?? [];
    };

    const handleUpdatePortfolio = (
        symbolData: SupabasePortfolioRow,
        equityDetails: EquityDetails
    ) => {
        const quantity = symbolData.quantity;
        const avgValue = symbolData.avg_value;
        const lastPrice = equityDetails?.priceInfo?.lastPrice ?? avgValue;

        setCurrentPortfolio((prev) => ({
        totalInvested: prev.totalInvested + avgValue * quantity,
        currentInvestment: prev.currentInvestment + lastPrice * quantity,
        totalReturns: prev.totalReturns + (lastPrice - avgValue) * quantity,
        dayReturns: prev.dayReturns + (lastPrice - avgValue) * quantity, // Modify if you want actual day change
        }));
    };

    const { data, isFetching:isLoading, refetch:refetchPortfolio } = useQuery({
        queryKey: ["portfolio"],
        queryFn: getPortfolio,
        enabled: fetchData,
        refetchOnWindowFocus:true,
        refetchOnMount:true
    });

    const loadPortfolio = async () => {
        refetchPortfolio();
        setIsPortfolioLoading(true);
        const data = await portfolioMappedData();
        setPortfolioList(data);
        setIsPortfolioLoading(false);
    }

    useEffect(() => {
        if (data && data?.length>0) {
            loadPortfolio();
        }
    }, [data]);

    useEffect(() => {
        if(currentPortfolio.dayReturns <= 0 && portfolioList.length > 0) {
            playAudio({audioPlayType: 'portfolioNegative'});
        }
    }, [portfolioList]);


    const portfolioMappedData = async (): Promise<PortfolioData[]> => {

        setCurrentPortfolio({
            totalInvested: 0,
            currentInvestment: 0,
            totalReturns: 0,
            dayReturns: 0,
        });

        const updatedPortfolioData = await Promise.all(
            data?.map(async (symbolData) => {
                try {
                const equityDetails = await getEquityDetails(symbolData.symbol);
                const lastPrice = equityDetails?.priceInfo?.lastPrice ?? symbolData.avg_value;

                const totalInvested = symbolData.avg_value * symbolData.quantity;
                const currentInvestment = lastPrice * symbolData.quantity;

                handleUpdatePortfolio(symbolData, equityDetails);

                return {
                    symbol: symbolData.symbol,
                    companyName: equityDetails?.info?.companyName ?? "",
                    numberOfShares: symbolData.quantity,
                    totalInvested,
                    currentInvestment,
                    avgValue: symbolData.avg_value,
                };
                } catch  {
                    alertPopupRef.current?.show({
                        title: "Error",
                        message: "Failed to fetch equity details",
                        type: "error",
                    });
                    const fallbackAmount = symbolData.avg_value * symbolData.quantity;

                    return {
                        symbol: symbolData.symbol,
                        companyName: "",
                        numberOfShares: symbolData.quantity,
                        totalInvested: fallbackAmount,
                        currentInvestment: fallbackAmount,
                        avgValue: symbolData.avg_value,
                    };
                }
            }) ?? []
        );


        return updatedPortfolioData;
    };

  return {
    isPortfolioLoading:isLoading || isPortfolioLoading,
    isGetEquityDetailsPending,
    currentPortfolio,
    portfolioList,
    loadPortfolio,
  };
};
