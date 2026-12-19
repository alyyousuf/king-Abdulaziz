import {
  History,
  Map,
  BookOpen,
  Route,
  GraduationCap,
  Sparkles,
  ScrollText,
  Info,
  LibraryBig,
  Landmark,
  Compass,
  type LucideIcon,
} from 'lucide-react';
import { b, type Bilingual } from '@/data/atlas';

export type Destination = { title: Bilingual; href: string; icon: LucideIcon; art: string };
export const sections: Destination[] = [
  { title: b('الخط الزمني', 'Timeline'), href: '/timeline', icon: History, art: 'time' },
  { title: b('الخريطة التاريخية', 'Historical map'), href: '/map', icon: Map, art: 'cartography' },
  { title: b('المكتبة الرقمية', 'Digital library'), href: '/library', icon: BookOpen, art: 'books' },
  { title: b('المسارات القصصية', 'Story trails'), href: '/stories', icon: Route, art: 'routes' },
  { title: b('المختبر التعليمي', 'Learning lab'), href: '/lab', icon: GraduationCap, art: 'learning' },
  { title: b('المساعد المعرفي', 'Knowledge guide'), href: '#assistant', icon: Sparkles, art: 'knowledge' },
];
export const journey: Destination = {
  title: b('رحلة الملك المؤسس', 'The King’s journey'),
  href: '/journey',
  icon: Compass,
  art: 'palace',
};
export const about: Destination = {
  title: b('عن البوابة', 'About the portal'),
  href: '/about',
  icon: Info,
  art: 'palace',
};
export const extras: Destination[] = [
  sections[3],
  sections[4],
  sections[5],
  { title: b('الوثيقة تتحدث', 'Inside the document'), href: '/library/decree', icon: ScrollText, art: 'learning' },
  { title: b('دليل المصادر', 'Source guide'), href: '/sources', icon: LibraryBig, art: 'books' },
  { title: b('فرص الشراكة', 'Partnerships'), href: '/about#partnership', icon: Landmark, art: 'horizon' },
  about,
];
