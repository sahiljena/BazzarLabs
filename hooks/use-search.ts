import { nseIndia } from '@/constants/nseIndiaConstructor';
import { useState } from 'react';

export const useSearch = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [resultDataMap, setResultDataMap] = useState<Record<string, any>>({});
    const search = async (searchString: string) => {
        if(searchString.length<2) return;
        setIsLoading(true);
        if (!!resultDataMap?.[searchString]?.length) {
            setIsLoading(false);
            return resultDataMap[searchString];
        }
        try {
            const data = await nseIndia.getDataByEndpoint(
                `/api/NextApi/search/autocomplete?q=${searchString}`,
            );
            setResultDataMap(prev => ({ ...prev, [searchString]: data?.symbols }));
            setIsLoading(false);
            return data?.symbols;
        } catch (error) {
            setIsLoading(false);
            return [];
        }
    };
    return { search, isLoading, resultDataMap };
};
