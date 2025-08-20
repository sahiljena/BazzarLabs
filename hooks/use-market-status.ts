import { useState } from "react";

import { alertPopupRef } from "@/components/alert-popup";
import { nseIndia } from "@/constants/nseIndiaConstructor";
import { useQuery } from "@tanstack/react-query"
import { useEffect } from "react";

export const useMarketStatus = () => {

    const [lastFetchedTime, setLastFetchedTime] = useState<Date|null>();
    const [marketStatus, setMarketStatus] = useState<string>('CLOSED');


    const { data, isFetching, error } = useQuery({
        queryKey: ['market-status'],
        queryFn: async () => {
            const data = await nseIndia.getDataByEndpoint('/api/marketStatus');
            setLastFetchedTime(new Date());
            return data;
        },
        refetchInterval: 30000,
    })


    useEffect(() => {
        if (data) {
            const status = data?.marketState?.[0]?.marketStatus?.toLowerCase();
            if(status?.includes('close') || status?.includes('closed')){
                setMarketStatus('CLOSED');
                alertPopupRef.current?.show({
                    title: 'Market is closed',
                    message: 'The market is closed and trading is not taking place.',
                    id: 'market-closed',
                });
               
            } else {
                setMarketStatus('OPEN');
                alertPopupRef.current?.show({
                    title: 'Market is open',
                    message: 'The market is open and trading is currently taking place.',
                    withTimeout: false,
                    timeout: 3000,
                    id: 'market-open',
                    type: 'success',
                });
            }
        }
    }, [data]);

    return { data, isFetching, error, lastFetchedTime, marketStatus };
}