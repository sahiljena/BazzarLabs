import { nseIndia } from "@/constants/nseIndiaConstructor";
import { useMutation, useQuery } from "@tanstack/react-query";
import { EquityDetails } from "stock-nse-india/build/interface";

export const useGetEquityDetails = (symbol: string) => {

    const fetchEquityDetails = async (symbolParam: string): Promise<EquityDetails> => {
        try {
            const response = await nseIndia.getEquityDetails(symbolParam || symbol);
            return response as EquityDetails;
        } catch (error: any) {
            throw new Error(error?.message || 'Failed to fetch equity details');
        }
    };

    const { data, isFetching } = useQuery<EquityDetails>({
        queryKey: ['equityDetails', symbol],
        queryFn: () => fetchEquityDetails(symbol),
        refetchInterval:3000,
    });

    const {
        mutateAsync: getEquityDetails,
        isPending: isGetEquityDetailsPending
    } = useMutation<EquityDetails, Error, string>({
        mutationFn: fetchEquityDetails,
    });

    return {
        equityDetails: data as EquityDetails,
        isEquityDetailsLoading: isFetching,
        getEquityDetails,
        isGetEquityDetailsPending,
    };
};
