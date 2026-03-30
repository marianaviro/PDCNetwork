/**
 * Maps readable alias keys to the exact TSV column header strings.
 * These must match the TSV headers character-for-character.
 */
export const COLUMNS = {
  language: 'idioma',
  participantId: 'participanteID',
  relevant: 'relevante',
  duplicate: 'duplicado',
  projectId: 'proyectoID',
  projectName: 'Nombre del proyecto',
  description: 'Breve descripción del proyecto',
  descriptionEs: '(Español) Breve descripción del proyecto',
  role: '¿Cuál es (o era) tu rol en el proyecto?',
  institutionName: 'Especifique el nombre de la institución',
  standardInstitutionName: 'Nombre Estandard de la Institucion/Organizacion/Unidad',
  standardInstitutionName2: 'Nombre Estandard de la Institucion/Organizacion/Unidad (número 2)',
  standardInstitutionName3: 'Nombre Estandard de la Institucion/Organizacion/Unidad (número 3)',
  institutionType: '¿Como clasificas la institución principal donde se encuentra (o se encontraba) emplazado el proyecto?',
  institutionLocation: '¿Dónde está (o estuvo) localizada esta institución?',
  countries: '¿En cuál de los siguientes países de América Latina se implementa (o implementaba) el proyecto?',
  yearEnded: '¿En qué año finalizaste tu participación en el proyecto?',
  prioritizedProject: '¿Cuál de los tres proyectos que mencionaste anteriormente eliges priorizar?',
  governance: '¿Quién o quiénes están (o estaban) involucrados en la gobernanza del proyecto seleccionado?',
  teamFunctions: '¿Cuáles son (o fueron) las funciones principales del equipo responsable del proyecto seleccionado?',
  targetAudience: '¿A quién está (o estuvo) dirigida principalmente la labor del proyecto seleccionado?',
  teamSize: '¿Con cuántas personas cuenta (o contaba) el equipo de trabajo del proyecto seleccionado?',
  financing: '¿Cómo se financia (o financiaba)  el proyecto seleccionado ?',
  lifecycleStage: '¿En qué etapa del ciclo de vida se encuentra actualmente (o se encontraba durante tu participación) la institución que lideraba el proyecto seleccionado?',
  continuityFactors: '¿Qué factores han sido (o fueron) principales determinantes para la continuidad o terminación del proyecto seleccionado?',
  mandate: '¿Cuál fue el mandato institucional o propósito principal con el que se creó el proyecto seleccionado ?',
  valuedResults: '¿Qué tipo de resultados son (o eran) más valorados por la institución a la que pertenece  (o pertenecía) el proyecto seleccionado? (Outcome Goals)',
  successIndicators: '¿Cómo se mide (o medía) el éxito del proyecto? (Success Indicators)',
  documentation: '¿Cómo se documentan (o documentaban) las actividades y aprendizajes del proyecto seleccionado?',
  repositoryExists: '¿Existe algún repositorio (interno o externo) donde se sistematizan (o sistematizaban) estas experiencias?',
  repositoryDescription: 'Describe brevemente el repositorio existente o en desarrollo',
  recurringThemes: '¿Cuáles son (o fueron) los temas más recurrentes  del proyecto seleccionado?',
  methods: '¿Qué enfoques de trabajo y/o métodos se han utilizado para desarrollar los proyectos?',
  projectMonitoring: '¿Cómo se hace (o se hizo) seguimiento al proyecto seleccionado ?',
  postActivityMonitoring: '¿Cómo se hace (o se hizo) seguimiento a los proyectos una vez finalizadas las actividades?',
};

/**
 * Human-readable display titles for chart headings (in Spanish).
 */
export const COLUMN_TITLES = {
  role: '¿Cuál es tu rol en el proyecto?',
  institutionType: 'Tipo de institución',
  governance: 'Gobernanza',
  teamFunctions: 'Funciones principales del equipo',
  targetAudience: '¿A quién está dirigida la labor?',
  teamSize: 'Tamaño del equipo',
  financing: 'Financiamiento',
  lifecycleStage: 'Etapa del ciclo de vida',
  continuityFactors: 'Factores de continuidad o terminación',
  valuedResults: 'Resultados más valorados',
  successIndicators: 'Indicadores de éxito',
  documentation: 'Documentación de actividades y aprendizajes',
  repositoryExists: '¿Existe un repositorio?',
  recurringThemes: 'Temas más recurrentes',
  methods: 'Enfoques y métodos utilizados',
  projectMonitoring: 'Seguimiento al proyecto',
  postActivityMonitoring: 'Seguimiento post-actividades',
};
