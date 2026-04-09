import { useQuery } from "@tanstack/react-query";
import { bannerRepo } from "../api/banner.repo";

export const useBanners = () => {
  return useQuery({
    queryKey: ["banners"],
    queryFn: () => bannerRepo.getBanners(),
    select: (res) => res.data || [],
  });
};
