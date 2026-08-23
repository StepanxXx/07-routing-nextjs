import Link from 'next/link';
import { Tag } from '@/types/note';

import css from './SidebarNotes.module.css';

const NotesSidebar = async () => {
  const categories = Object.keys(Tag);

  return (
    <ul className={css.menuList}>
      <li className={css.menuItem}>
        <Link href={`/notes/filter/all`} className={css.menuLink}>
          All notes
        </Link>
      </li>
      {categories.map((tag: string) => (
        <li key={tag} className={css.menuItem}>
          <Link
            href={`/notes/filter/${Tag[tag as keyof typeof Tag]}`}
            className={css.menuLink}
          >
            {Tag[tag as keyof typeof Tag]}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default NotesSidebar;
