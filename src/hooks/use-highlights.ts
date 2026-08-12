import { useQuery } from "@tanstack/react-query";

import { getPublicHighlights } from "@/lib/supabase";

export function useHighlights() {
  return useQuery({
    queryKey: ["sabores-highlights"],
    queryFn: getPublicHighlights,
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });
}
