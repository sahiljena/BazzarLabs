import { supabase } from "@/modules/auth/supabase";
import { useQuery } from "@tanstack/react-query";
import { WalletTransaction } from "@/interface/wallet-transaction";
import { EquityTransaction } from "@/interface/equity-transaction";

export const useTransactions = () => {
    const { data: walletTransactions, isFetching:isWalletTransactionsFetching } = useQuery({
        queryKey: ['wallet-transactions'],
        queryFn: () => getTransactions(),
    });

    const { data: equityTransactions, isFetching: isEquityTransactionsFetching } = useQuery({
        queryKey: ['equity-transactions'],
        queryFn: () => getEquityTransactions(),
    });
    

    const getTransactions = async () => {
        const { data, error } = await supabase.from('Wallet_transactions').select('*');
        if (error) throw error;
        return data as WalletTransaction[];
    };

    const getEquityTransactions = async () => {
        const { data, error } = await supabase.from('Symbol_transactions').select('*').order('created_at', { ascending: false });
        if (error) throw error;
        return data as EquityTransaction[];
    };

    return {
        equityTransactions,
        isWalletTransactionsFetching,
        walletTransactions,
        isEquityTransactionsFetching,
    };
};