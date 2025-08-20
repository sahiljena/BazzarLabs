import { useQuery } from "@tanstack/react-query";
import { nseIndia } from "@/constants/nseIndiaConstructor";
import { useEffect, useMemo, useState } from "react";

export interface MarketIndex {
    indexName: string;
    open: number;
    high: number;
    low: number;
    last: number;
    previousClose: number;
    percChange: number;
    icChange: number;
    icPerChange: number;
    indicativeClose: number;
    isConstituents: string; // could be "Y" or "N"
    constituents: null | unknown; // replace `unknown` with actual type if you have it
    timeVal: string; // "24-Apr-2025 15:30"
    yearHigh: number;
    yearLow: number;
  }
export interface StockData {
  symbol: string;
  series: string;
  openPrice: number;
  highPrice: number;
  lowPrice: number;
  lastPrice: number;
  previousClose: number;
  change: number;
  pChange: number;
  totalTradedVolume: number;
  totalTradedValue: number;
  lastUpdateTime: string;
  percentChange:number;
}
export interface SnapShotType {
  type:string;
  key:string;
  name:string;
}

export const useGetMarketSnapShot = ({type, key}:{type:string, key:string}) => {
  const getMarketSnapShot = async (): Promise<MarketIndex[]> => {
 
    const data = await nseIndia.getDataByEndpoint(
      `/api/NextApi/apiClient?functionName=getMarketSnapshot&&type=${type}`
    );
    return data.data?.[key];
  
  };

  const {data, isFetching} = useQuery({
    queryKey:['market-snapshot',type],
    queryFn:getMarketSnapShot
  })

  return { data: data as unknown as StockData[], isFetching }
}
  

export const useHomePage = () => {

  const [selectedSnapShotType, setSelectedSnapShotType] = useState({ type: 'G', name: 'Top Gainer', key: 'topGainers'})

  const getActiveEquities = async (): Promise<MarketIndex[]> => {
    const data = await nseIndia.getDataByEndpoint(
      "/api/NextApi/apiClient?functionName=getIndexData&&type=All"
    );
    return data.data;
  };

  const {data:topGainers, isFetching:isTopGainersFetching} = useGetMarketSnapShot({type:'G', key:'topGainers'});
  const {data:topLoosers, isFetching:isTopLoosersFetching} = useGetMarketSnapShot({type:'L', key:'topLoosers'});
  const {data:mostActiveByValue, isFetching:isMostActiveByValueFetching} = useGetMarketSnapShot({type:'MAVA', key:'mostActiveValue'});
  const {data:mostActiveByVol, isFetching:isMostActiveByVolFetching} = useGetMarketSnapShot({type:'MAVO', key:'mostActiveVolume'});


  const snapshotOptions:SnapShotType[] = useMemo(()=>{
    return [
      { type: 'G', name: 'Top Gainer', key: 'topGainers'},
      { type: 'L', name: 'Top Looser', key: 'topLoosers'},
      { type: 'MAVA', name: 'Most Active By Value', key: 'mostActiveByValue'},
      { type: 'MAVO', name: 'Most Active By Volume', key: 'mostActiveByVol'}
    ];
  },[]) 

  useEffect(()=>{
    setSelectedSnapShotType(snapshotOptions[0]);
  },[snapshotOptions]);

  const handleSnapShotClick = (type:SnapShotType)=>{
    setSelectedSnapShotType(type)
  }



  

  const {
    data: activeEquities,
    isFetching: isActiveEquityLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["home-page-active-equities"],
    queryFn: getActiveEquities,
    refetchOnWindowFocus:true
  });
  

  return {
    activeEquities,
    isActiveEquityLoading,
    isError,
    error,
    topGainers,
    topLoosers,
    mostActiveByValue,
    mostActiveByVol,
    isTopGainersFetching,
    isTopLoosersFetching,
    isMostActiveByValueFetching,
    isMostActiveByVolFetching,
    snapshotOptions,
    selectedSnapShotType,
    handleSnapShotClick
  };
};
