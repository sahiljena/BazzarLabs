import { lightColors } from "@rneui/themed";
import { EquityCorporateInfo } from "stock-nse-india/build/interface";

export const useFinancials = () => {

    const generateBarChartData = (data?:EquityCorporateInfo) => {
        const incomeData:any[] = [];
        const expenditureData:any[] = [];
        const profitLossData:any[] = [];
      
        data?.financial_results?.data.forEach((entry) => {
          const label = `${entry?.from_date?.split(" ")[1]}-${entry?.to_date?.split(" ")[1]}`;
      
          incomeData?.push({
            value: parseFloat(entry?.income),
            label,
            fontColor: lightColors.primary
          });
      
          expenditureData?.push({
            value: parseFloat(entry.expenditure),
            label,
            fontColor: lightColors.primary
          });
      
          profitLossData?.push({
            value: parseFloat(entry.proLossAftTax),
            label,
            fontColor: lightColors.primary
          });
        });
      
        return { incomeData, expenditureData, profitLossData };
      };

    return { generateBarChartData };
};
