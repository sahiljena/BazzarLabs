
import { supabase } from "../../auth/supabase";
import { useQuery } from "@tanstack/react-query";
export const useProfile = () => {
    const { data: userProfile, isLoading: isLoadingUserProfile } = useQuery({
        queryKey: ['userProfile'],
        queryFn: async () => {
            const { data } = await supabase.auth.getUser();
            return data?.user;
        },
    });
    
   
    return { userProfile, isLoadingUserProfile };
};
