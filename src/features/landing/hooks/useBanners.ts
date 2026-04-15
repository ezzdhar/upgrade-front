import { useQuery } from "@tanstack/react-query";
import { bannerRepo } from "../api/banner.repo";
import { useParams } from "next/navigation";

export const useBanners = () => {
  const { locale } = useParams();

  return useQuery({
    queryKey: ["banners", locale],
    queryFn: () => bannerRepo.getBanners(),
    select: (res) => res.data || [],
  });
};
