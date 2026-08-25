'use client';
import { default as NotesClientExternal } from '../../Notes.client'
import type { Tag } from '@/types/note';

interface NotesClientProps {
  tag: Tag | null;
}

export default function NotesClient({ tag }: NotesClientProps) {
  return <NotesClientExternal tag={tag} />;
}
