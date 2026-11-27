import JavaCert from '../images/java.png';
import HTML5Cert from '../images/html5.png';
import DBCert from '../images/database.png';
import ExcelCert from '../images/excel.png';
import UdemyCert from '../images/udemy.png';
import DeviceConfigCert from '../images/device-configuration.png';
import NetworkingBasicsCert from '../images/networking-basics.png';

export interface CertificateProps {
  title: string;
  issuer: 'Certiport' | 'Cisco' | 'Udemy';
  picture: string;
  issued: string;
  link: string;
}

export const certificates: CertificateProps[] = [
  {
    title: 'System Design Masterclass (2026) — FAANG Insiders',
    issuer: 'Udemy',
    picture: UdemyCert,
    issued: 'Aug 2026',
    link: 'http://ude.my/UC-e1539b79-2e5e-4f40-bd81-9603ed227b77',
  },
  {
    title: 'Networking Basics',
    issuer: 'Cisco',
    picture: NetworkingBasicsCert,
    issued: 'Mar 2026',
    link: 'https://www.credly.com/badges/69f5aa96-23c4-4904-98d4-e638112b5b45/public_url',
  },
  {
    title: 'System Design for Beginners',
    issuer: 'Udemy',
    picture: UdemyCert,
    issued: 'Jan 2026',
    link: 'http://ude.my/UC-19cc20ba-ecf4-47c3-9c8a-7461221c7e7e',
  },
  {
    title: 'Device Configuration and Management',
    issuer: 'Certiport',
    picture: DeviceConfigCert,
    issued: 'Jan 2026',
    link: 'https://www.credly.com/badges/f1b42fa2-511f-4599-b934-917994406c77/public_url',
  },
  {
    title: 'IT Specialist: Java',
    issuer: 'Certiport',
    picture: JavaCert,
    issued: 'Jan 2025',
    link: 'https://www.credly.com/badges/2d818d4f-4168-47ea-b44a-6333a2bbfe70/public_url',
  },
  {
    title: 'HTML5 Application Development',
    issuer: 'Certiport',
    picture: HTML5Cert,
    issued: 'Jun 2024',
    link: 'https://www.credly.com/badges/492fc82b-edc2-48bd-8dbd-6d087699d6dc/public_url',
  },
  {
    title: 'IT Specialist: Databases',
    issuer: 'Certiport',
    picture: DBCert,
    issued: 'Jan 2024',
    link: 'https://www.credly.com/badges/fcdd5372-9073-413c-a192-559b01266908/public_url',
  },
  {
    title: 'Excel Associate (Office 2019)',
    issuer: 'Certiport',
    picture: ExcelCert,
    issued: 'Jan 2023',
    link: 'https://www.credly.com/badges/c5a5d462-8376-4e7a-9a0a-deeb860058e7/public_url',
  },
];
