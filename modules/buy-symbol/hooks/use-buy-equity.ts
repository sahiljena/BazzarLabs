import { useGetEquityDetails } from '@/hooks/use-get-equity-details';
import { supabase } from '@/modules/auth/supabase';
import { alertPopupRef } from '@/components/alert-popup';
import { useMemo, useState } from 'react';
import { useBalanceProfile } from '@/modules/profile/hooks/use-balance-profile';
import { useMutation } from '@tanstack/react-query';
import { formatAmount } from '@/utils/format-amount';
import { queryClient } from '@/app/_layout';
import { useMarketStatus } from '@/hooks/use-market-status';

export const useBuyEquity = (symbol?: string) => {
    const [quantity, setQuantity] = useState('');

    const { equityDetails, isEquityDetailsLoading } = useGetEquityDetails(symbol ?? '');
    const { userBalanceProfile } = useBalanceProfile();
    const { marketStatus } = useMarketStatus();

    const expectedPrice = useMemo(() => {
        return Number(quantity) * (equityDetails?.priceInfo?.lastPrice ?? 0);
    }, [quantity, equityDetails?.priceInfo?.lastPrice]);

    const isPlaceOrderDisabled = useMemo(() => {
        return Number(quantity) === 0 || expectedPrice > userBalanceProfile?.[0]?.balance;
    }, [quantity, expectedPrice, userBalanceProfile]);

    const expectedRemainingBalance = useMemo(() => {
        return userBalanceProfile?.[0]?.balance - expectedPrice;
    }, [expectedPrice, userBalanceProfile]);

    const userBalance = userBalanceProfile?.[0]?.balance;

    const handleQuantityChangeFromInput = (text: string) => {
        setQuantity(text);
    };

    const buyEquity = async () => {
        const { data, error } = await supabase.rpc('buy_symbol', {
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

    const { mutateAsync: buyEquityMutation, isPending: isBuyEquityPending } = useMutation({
        mutationFn: buyEquity,
        onSuccess: () => {
            alertPopupRef.current?.show({
                title: 'Success',
                message: `${symbol} bought successfully. You have ₹${formatAmount(
                    Number(
                        userBalanceProfile?.[0]?.balance?.toFixed(2) -
                            Number(quantity) * Number(equityDetails?.priceInfo?.lastPrice),
                    ),
                )} left in your account`,
                type: 'success',
            });
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['userBalanceProfile', 'portfolio'] });
        },
    });

    const handleBuyEquity = async () => {
        // if (marketStatus === 'CLOSED') {
        //     alertPopupRef.current?.show({
        //         title: 'Market is closed',
        //         message: 'The market is closed and trading is not taking place.',
        //         type: 'error',
        //     });
        //     return;
        // }
        await buyEquityMutation();
    };

    return {
        equityDetails,
        isEquityDetailsLoading,
        quantity,
        setQuantity,
        handleBuyEquity,
        handleQuantityChangeFromInput,
        isPlaceOrderDisabled,
        expectedRemainingBalance,
        userBalance,
        expectedPrice,
        isBuyEquityPending,
        buyEquityMutation,
    };
};
