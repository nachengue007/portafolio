import type { TFunction } from "i18next";

export interface Entrada {
  nombre: string;
  titulo: string;
  duracion: string;
  estado?: string;
  descripcion: string;
  aptitudes: string[];
}

export function getExperiencia(t: TFunction): Entrada[] {
  return [
    {
      nombre: t('education.job3.name'),
      titulo: t('education.job3.title'),
      duracion: `${t('month.oct')} 2025 - ${t('month.cur')}`,
      descripcion: t('education.job3.description'),
      aptitudes: ["Python"]
    },
    {
      nombre: t('education.job2.name'),
      titulo: t('education.job2.title'),
      duracion: `${t('month.jan')} 2018 - ${t('month.cur')}`,
      descripcion: t('education.job2.description'),
      aptitudes: ["Windows", "Debian", "Ubuntu", "LinuxMint", "Microsoft Office", "OpenOffice"]
    },
    {
      nombre: t('education.job1.name'),
      titulo: t('education.job1.title'),
      duracion: `${t('month.feb')} 2025 - ${t('month.dec')} 2025`,
      descripcion: t('education.job1.description'),
      aptitudes: ["PostgreSQL", "TypeScript", "NextJS", "ReactJS", "Shadcn"]
    },
  ];
}

export function getEstudios(t: TFunction): Entrada[] {
  return [
    {
      nombre: t('education.education6.name'),
      titulo: t('education.education6.title'),
      duracion: `${t('month.apr')} 2021 - ${t('month.oct')} 2025`,
      estado: t('education.status_complete'),
      descripcion: t('education.education6.description'),
      aptitudes: ["C/C++", "Java", "Python", "HTML", "jQuery", "SQL", "MySQL", "PhpMyAdmin", "PHP", "Django", "Django REST Framework", "Node.js", "Vue.js", "Docker"]
    },
    {
      nombre: t('education.education5.name'),
      titulo: t('education.education5.title'),
      duracion: `${t('month.mar')} 2025 - ${t('month.jun')} 2025`,
      estado: t('education.status_complete'),
      descripcion: t('education.education5.description'),
      aptitudes: ["Microsoft SQL Server", "SQL Server Management Studio", "Visual Studio", ".NET Framework", "ASP.NET", "Reactjs"]
    },
    {
      nombre: t('education.education4.name'),
      titulo: t('education.education4.title'),
      duracion: `${t('month.aug')} 2023 - ${t('month.dec')} 2023`,
      estado: t('education.status_abandoned'),
      descripcion: t('education.education4.description'),
      aptitudes: ["Python", "Oracle SQL Developer", "InfoStat", "Prolog"]
    },
    {
      nombre: t('education.education3.name'),
      titulo: t('education.education3.title'),
      duracion: `${t('month.mar')} 2023 - ${t('month.apr')} 2023`,
      estado: t('education.status_complete'),
      descripcion: t('education.education3.description'),
      aptitudes: ["Sistemas de Gestión Ambiental", "Sistemas de Calidad", "Sistemas de Producción", "Seguridad y Salud Ocupacional (OHS)", "5S"]
    },
    {
      nombre: t('education.education2.name'),
      titulo: t('education.education2.title'),
      duracion: "2020 - 2020",
      estado: t('education.status_complete'),
      descripcion: t('education.education2.description'),
      aptitudes: ["HTML", "CSS"]
    },
    {
      nombre: t('education.education1.name'),
      titulo: t('education.education1.title'),
      duracion: "2018 - 2018",
      estado: t('education.status_complete'),
      descripcion: t('education.education1.description'),
      aptitudes: ["HTML"]
    },
  ];
}
