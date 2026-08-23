import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from '@tanstack/react-query';
import { fetchNotes } from '@/lib/api';
import NotesClient from './Notes.client';

export default async function Notes() {
  const queryClient = new QueryClient();
  const queryKey = ['notes', '', 1, undefined] as const;

  await queryClient.prefetchQuery({
    queryKey,
    queryFn: () => fetchNotes('', 1, undefined),
  });

  const error = queryClient.getQueryState(queryKey)?.error;

  if (error) {
    throw error;
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient />
    </HydrationBoundary>
  );
}
