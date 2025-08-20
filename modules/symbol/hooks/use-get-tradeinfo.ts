import { nseIndia } from '@/constants/nseIndiaConstructor';
import { useQuery } from '@tanstack/react-query';

interface IUseGetEquityTradeInfo {
    symbol: string;
}

export const useGetEquityTradeInfo = ({ symbol = '' }: IUseGetEquityTradeInfo) => {
    const getTradeInfo = async () => {
        const data = nseIndia.getEquityTradeInfo(symbol);
        return data;
    };

    const { data, isFetching } = useQuery({
        queryKey: ['trade-info', symbol],
        queryFn: getTradeInfo,
        refetchInterval: 60000,
        enabled: !!symbol,
    });

    return { tradeInfo:data, isTradeInfoFetching:isFetching };
};
