import { nseIndia } from "@/constants/nseIndiaConstructor";
import { useQuery } from "@tanstack/react-query";

interface IUseSymbolIntraDayData{
    symbol:string;
}
export const useSymbolIntraDayData = ({ symbol }: IUseSymbolIntraDayData) => {
  
    const getIntraDayData = async () => {
        try{
            const data = await nseIndia.getEquityIntradayData(symbol);
            return data;
        }catch(err){
            console.log("err",err)
            return err
        }
    };
  
    const { data: intradayInfo, isFetching: isHistoricalDataFetching } = useQuery({
      queryKey: ['intraday-data', symbol],
      queryFn: () => getIntraDayData(),
      refetchInterval:3000
    });
  
    return {
      intradayInfo,
      isHistoricalDataFetching
    };
  };
  