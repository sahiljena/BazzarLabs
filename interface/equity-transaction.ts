export interface EquityTransaction {
    transaction_id: string;
    transaction_type: string;
    amount: number;
    created_at: string;
    symbol: string;
    quantity: number;
    price: number;
}


export interface CustomEquityTransaction {
    symbol: string,
    quantity: number,
    totalInvested:number;
}