import { IconType } from 'react-icons';
import {
  FaJava,
  FaReact,
  FaPython,
  FaAndroid,
  FaPhp,
  FaNodeJs,
  FaDigitalOcean,
  FaHtml5,
  FaCss3Alt,
  FaFigma,
  FaGithub,
  FaLaravel,
  FaDocker,
} from 'react-icons/fa';
import { IoLogoJavascript } from 'react-icons/io5';
import { FaGitAlt } from 'react-icons/fa6';
import { RiTailwindCssFill } from 'react-icons/ri';
import {
  SiTypescript,
  SiSqlite,
  SiPrisma,
  SiCloudinary,
  SiExpo,
  SiApachekafka,
  SiExpress,
  SiMongodb,
  SiFilament,
  SiNginx,
} from 'react-icons/si';
import { DiMsqlServer, DiMysql, DiRedis } from 'react-icons/di';
import { AiFillOpenAI } from 'react-icons/ai';
import { BiLogoFlask, BiLogoPostgresql } from 'react-icons/bi';

export type StackCategory = 'Frontend' | 'Backend & Data' | 'Infrastructure & Tools';

export interface IconProps {
  icon: IconType;
  iconLanguage: string;
  category: StackCategory;
}

export const frontEndIcons: IconProps[] = [
  { icon: FaReact, iconLanguage: 'React', category: 'Frontend' },
  { icon: SiTypescript, iconLanguage: 'TypeScript', category: 'Frontend' },
  { icon: IoLogoJavascript, iconLanguage: 'JavaScript', category: 'Frontend' },
  { icon: RiTailwindCssFill, iconLanguage: 'Tailwind CSS', category: 'Frontend' },
  { icon: FaHtml5, iconLanguage: 'HTML5', category: 'Frontend' },
  { icon: FaCss3Alt, iconLanguage: 'CSS3', category: 'Frontend' },
  { icon: SiExpo, iconLanguage: 'Expo', category: 'Frontend' },
];

export const backEndIcons: IconProps[] = [
  { icon: FaLaravel, iconLanguage: 'Laravel', category: 'Backend & Data' },
  { icon: SiFilament, iconLanguage: 'Filament', category: 'Backend & Data' },
  { icon: FaPhp, iconLanguage: 'PHP', category: 'Backend & Data' },
  { icon: FaNodeJs, iconLanguage: 'Node.js', category: 'Backend & Data' },
  { icon: SiExpress, iconLanguage: 'Express', category: 'Backend & Data' },
  { icon: FaPython, iconLanguage: 'Python', category: 'Backend & Data' },
  { icon: BiLogoFlask, iconLanguage: 'Flask', category: 'Backend & Data' },
  { icon: FaJava, iconLanguage: 'Java', category: 'Backend & Data' },
  { icon: BiLogoPostgresql, iconLanguage: 'PostgreSQL', category: 'Backend & Data' },
  { icon: DiMysql, iconLanguage: 'MySQL', category: 'Backend & Data' },
  { icon: SiMongodb, iconLanguage: 'MongoDB', category: 'Backend & Data' },
  { icon: DiMsqlServer, iconLanguage: 'MS SQL Server', category: 'Backend & Data' },
  { icon: SiSqlite, iconLanguage: 'SQLite', category: 'Backend & Data' },
  { icon: DiRedis, iconLanguage: 'Redis', category: 'Backend & Data' },
  { icon: SiPrisma, iconLanguage: 'Prisma', category: 'Backend & Data' },
];

export const toolIcons: IconProps[] = [
  { icon: SiApachekafka, iconLanguage: 'Apache Kafka', category: 'Infrastructure & Tools' },
  { icon: FaDocker, iconLanguage: 'Docker', category: 'Infrastructure & Tools' },
  { icon: SiNginx, iconLanguage: 'NGINX', category: 'Infrastructure & Tools' },
  { icon: FaGitAlt, iconLanguage: 'Git', category: 'Infrastructure & Tools' },
  { icon: FaGithub, iconLanguage: 'GitHub', category: 'Infrastructure & Tools' },
  { icon: FaDigitalOcean, iconLanguage: 'DigitalOcean', category: 'Infrastructure & Tools' },
  { icon: AiFillOpenAI, iconLanguage: 'OpenAI API', category: 'Infrastructure & Tools' },
  { icon: SiCloudinary, iconLanguage: 'Cloudinary', category: 'Infrastructure & Tools' },
  { icon: FaAndroid, iconLanguage: 'Android Studio', category: 'Infrastructure & Tools' },
  { icon: FaFigma, iconLanguage: 'Figma', category: 'Infrastructure & Tools' },
];

export const allStackIcons: IconProps[] = [
  ...frontEndIcons,
  ...backEndIcons,
  ...toolIcons,
];
