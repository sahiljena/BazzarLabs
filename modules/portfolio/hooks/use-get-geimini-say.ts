import { getGeminiResponse } from "@/apis";
import { useQuery } from "@tanstack/react-query";
import { PortfolioData } from "./use-get-portfolio";

export const useGetGeminiSay = (portfolioList: PortfolioData[]) => {

    const prompt  = `
    You are a financial advisor.
    You are given a list of stocks and their details.
    You need to give a advice to the user based on the stock market.
    make it short and concise.
    Give decision to buy or sell or hold. You can use web search/ social media images of the companies, any important news of the companies.
    I want to at least 20% annual return on the portfolio.
    You can also recommend me to buy or sell any specific stock.
    You have to find the data from the internet.
    Give the response in the below format for each stock
    {
        "decision": "buy" | "sell" | "hold",
        "reason": "string",
        "webSearch": "string",
        "socialMedia": "string",
        "importantNews": "string"
    }
    JUST THE JSON RESPONSE NO OTHER TEXT
    USE LATEST DATA AND NEWS SOURCES AS SOME OF THEM ARE OLD
    ALL THE STOCKS ARE IN THE PORTFOLIO LIST ARE LISTED ALREADY

    ${JSON.stringify(portfolioList)}
    `

    const { data, isLoading } = useQuery({
        queryKey: ["geminiSay",portfolioList],
        queryFn: ()=>getGeminiResponse(prompt),
        enabled: portfolioList.length > 0,
    });


    return {
        data,
        isLoading,
    };




}
