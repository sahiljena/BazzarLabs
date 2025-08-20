import { useGetEquityDetails } from "@/hooks/use-get-equity-details";
import { supabase } from "@/modules/auth/supabase";
import { alertPopupRef } from "@/components/alert-popup";
import { useMemo, useState } from "react";
import { useBalanceProfile } from "@/modules/profile/hooks/use-balance-profile";
import { useMutation, useQuery } from "@tanstack/react-query";
import { queryClient } from "@/app/_layout";
import { useMarketStatus } from "@/hooks/use-market-status";
import { SupabasePortfolioRow } from "@/modules/portfolio/hooks/use-get-portfolio";

export const useSellEquity = (symbol: string) => {
    const [quantity, setQuantity] = useState('');

    const { equityDetails, isEquityDetailsLoading } = useGetEquityDetails(symbol);
    const { userBalanceProfile } = useBalanceProfile();
    const { marketStatus } = useMarketStatus();


    const getPortfolio = async (symbol: string): Promise<SupabasePortfolioRow> => {
        const response = await supabase
            .from("Portfolio")
            .select("*")
            .eq("symbol", symbol); // filter where symbol = symbol
    
        if (response.error) throw response.error;
        return response.data?.[0]?? [];
    };
    
    const { data:portfolioSymbolData } = useQuery({
        queryKey: ["portfolio", symbol],
        queryFn: () => getPortfolio(symbol),
        enabled: !!symbol, 
    });

    
    
    // Assuming user has a portfolio with the quantity of shares they own
    const availableQuantity = portfolioSymbolData?.quantity??0;

    const expectedPrice = useMemo(() => {
        return Number(quantity) * (equityDetails?.priceInfo?.lastPrice ?? 0);
    }, [quantity, equityDetails?.priceInfo?.lastPrice]);

    const isPlaceOrderDisabled = useMemo(() => {
        return Number(quantity) === 0 || Number(quantity) > availableQuantity;
    }, [quantity, availableQuantity]);


    const userBalance = userBalanceProfile?.[0]?.balance;

    const handleQuantityChangeFromInput = (text: string) => {
        setQuantity(text);
    };

    const sellEquity = async () => {
        const { data, error } = await supabase.rpc("sell_symbol", {
            p_symbol: symbol,
            p_quantity: Number(quantity),
            p_expected_price: Number(equityDetails?.priceInfo?.lastPrice),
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

    const { mutateAsync: sellEquityMutation, isPending: isSellEquityPending } = useMutation({
        mutationFn: sellEquity,
        onSuccess: () => {
            alertPopupRef.current?.show({
                title: 'Success',
                message: `${symbol} sold successfully `,
                type: 'success',
            });
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['userBalanceProfile', 'portfolio','portfolio'] });
            queryClient.invalidateQueries({queryKey:['portfolio']})
        },
    });

    const handleSellEquity = async () => {
        if (marketStatus === 'CLOSED') {
            alertPopupRef.current?.show({
                title: 'Market is closed',
                message: 'The market is closed and trading is not taking place.',
                type: 'error',
            });
            return;
        }
        await sellEquityMutation();
    };

    return {
        equityDetails,
        isEquityDetailsLoading,
        quantity,
        setQuantity,
        handleSellEquity,
        handleQuantityChangeFromInput,
        isPlaceOrderDisabled,
        expectedRemainingBalance:0,
        userBalance,
        expectedPrice,
        isSellEquityPending,
        availableQuantity
    };
};
