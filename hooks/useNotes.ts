import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { fetchNotes } from '@/lib/api';
import { toast } from 'react-hot-toast';
import { useEffect } from 'react';

export const useNotes = (search: string, page: number) => {
  const response = useQuery({
    queryKey: ['notes', search, page],
    queryFn: () => fetchNotes(search, page),
    placeholderData: keepPreviousData,
    refetchOnMount: false,
  });
  useEffect(() => {
    if (response.isError) {
      toast.error(response.error.message);
    }
  }, [response.error, response.isError]);

  return response;
};
