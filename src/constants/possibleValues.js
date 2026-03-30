/**
 * Predefined possible values for each survey column.
 * Used for matching multi-value responses and normalizing free-text "Otro" entries.
 */

export const ROLE_VALUES = [
  'Líder/ dueño(a) del proyecto',
  'Coordinador/a',
  'Investigador/a',
];

export const INSTITUTION_TYPE_VALUES = [
  'Gobierno nacional o federal',
  'Gobierno local (ciudad, municipio)',
  'Gobierno regional (estado, provincia)',
  'Universidad o centro de investigación',
  'Sociedad civil u ONG',
  'Empresa privada',
  'Organización internacional',
  'Laboratorio ciudadano / independiente',
  'No aplica / no sabe / no responde',
];

export const GOVERNANCE_VALUES = [
  'Ministerio o dependencia del gobierno',
  'Vínculo directo con la oficina de gobierno (ej. oficina del alcalde, presidente, gobernador)',
  'Universidad o centro de investigación',
  'Agencia de cooperación o apoyo',
];

export const LIFECYCLE_STAGE_VALUES = [
  'Fundación: momento de creación de la unidad, en el que se definen su mandato, propósito y formas iniciales de trabajo.',
  'Madurez: fase de mayor solidez en la que la unidad despliega proyectos de mayor escala, amplía alianzas y consolida aprendizajes.',
  'Consolidación: etapa de estabilización donde la unidad gana reconocimiento institucional, asegura recursos y establece metodologías propias.',
  'Cierre: proceso de desactivación formal de la unidad, sea por decisión política, falta de recursos o cumplimiento de objetivos.',
  'Transición: reconfiguración de la unidad en otro formato organizacional o la transferencia de capacidades y prácticas a otras áreas del gobierno.',
  'No aplica / no sabe/ no responde',
];

export const LIFECYCLE_SHORT_LABELS = {
  'Fundación': 'Fundación',
  'Madurez': 'Madurez',
  'Consolidación': 'Consolidación',
  'Cierre': 'Cierre',
  'Transición': 'Transición',
  'No aplica / no sabe/ no responde': 'No aplica / no sabe',
};

export const TEAM_SIZE_BUCKETS = [
  { min: 1, max: 3, label: '1–3 personas' },
  { min: 4, max: 6, label: '4–6 personas' },
  { min: 7, max: 10, label: '7–10 personas' },
  { min: 11, max: 20, label: '11–20 personas' },
  { min: 21, max: 50, label: '21–50 personas' },
  { min: 51, max: 99, label: '51–99 personas' },
  { min: 100, max: Infinity, label: '100+ personas' },
];

export const TEAM_FUNCTIONS_VALUES = [
  'Facilitación de procesos participativos',
  'Investigación aplicada',
  'Diseño o prototipado de políticas públicas',
  'Formación y capacitación',
  'Evaluación y monitoreo de programas',
  'Comunicación de conocimiento',
  'Desarrollo tecnológico o de servicios digitales',
];

export const TARGET_AUDIENCE_VALUES = [
  'Ciudadanía en general',
  'Servidores públicos',
  'Organizaciones de la sociedad civil',
  'Otras áreas del gobierno',
  'Academia',
  'Sector privado',
];

export const RECURRING_THEMES_VALUES = [
  'Participación ciudadana',
  'Servicios públicos',
  'Transformación digital',
  'Inclusión urbana',
  'Transparencia',
];

export const METHODS_VALUES = [
  'Diseño participativo / Co-creación',
  'Diseño centrado en las personas (Human-Centred Design)',
  'Pensamiento de diseño (Design Thinking)',
  'Diseño de servicios (Service Design)',
  'Perspectivas del comportamiento (Behavioral Insights)',
];

export const FINANCING_VALUES = [
  'Presupuesto público',
  'Fondos de cooperación internacional',
  'Convenios con universidades',
  'Donaciones privadas',
  'Proyectos autofinanciados',
];

export const CONTINUITY_FACTORS_VALUES = [
  'Apoyo institucional',
  'Financiamiento',
  'Cambios políticos',
  'Rotación de liderazgo',
  'No estoy seguro(a)',
];

export const VALUED_RESULTS_VALUES = [
  'Soluciones piloto',
  'Servicios implementados',
  'Cambios organizacionales',
  'Cambios normativos o regulatorios',
  'No sabe/ no responde',
];

export const SUCCESS_INDICATORS_VALUES = [
  'Logro de métricas o indicadores definidos por la propia institución líder del proyecto',
  'Servicios implementados',
  'Nivel de satisfacción ciudadana',
  'No sabe/ no responde',
];

export const DOCUMENTATION_VALUES = [
  'Redes internas o informes institucionales',
  'Eventos abiertos o de intercambio',
  'Reportes públicos',
  'Blogs u otros medios digitales',
  'No se documenta',
  'Artículos y publicaciones académicas',
];

export const REPOSITORY_EXISTS_VALUES = [
  'Si',
  'No',
  'En desarrollo',
];

export const PROJECT_MONITORING_VALUES = [
  'Entrevistas / grupos focales',
  'Testeo de soluciones con usuarios',
  'Prototipado ágil',
  'Etnografía / trabajo de campo cualitativo',
  'Mapas de experiencia / customer journey',
];

export const POST_ACTIVITY_MONITORING_VALUES = [
  'Seguimiento informal',
  'Evaluaciones estructuradas',
  'No se hace seguimiento',
];
