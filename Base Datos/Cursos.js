show dbs

use university

show collections

db.courses.insertMany([
    // Introducción a las Matemáticas
    {
        "codigo_curso": "MAT100",
        "nombre": "Introducción a las Matemáticas",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Aritmética y Combinatoria
    {
        "codigo_curso": "MAT101",
        "nombre": "Aritmética y Combinatoria",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT100"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Teoría de Números
    {
        "codigo_curso": "MAT102",
        "nombre": "Teoría de Números",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Cálculo I
    {
        "codigo_curso": "MAT103",
        "nombre": "Cálculo I",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Cálculo II
    {
        "codigo_curso": "MAT104",
        "nombre": "Cálculo II",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT103"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Cálculo III
    {
        "codigo_curso": "MAT105",
        "nombre": "Cálculo III",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Calculo IV
    {
        "codigo_curso": "MAT106",
        "nombre": "Calculo IV",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT105"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Calculo Numérico
    {
        "codigo_curso": "MAT107",
        "nombre": "Calculo Numérico",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT104", "MAT116"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Variable Compleja
    {
        "codigo_curso": "MAT108",
        "nombre": "Variable Compleja",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT105"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Cálculo de Variaciones
    {
        "codigo_curso": "MAT109",
        "nombre": "Cálculo de Variaciones",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["MAT105", "MAT104", "MAT116"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Análisis Real I
    {
        "codigo_curso": "MAT110",
        "nombre": "Análisis Real I",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Análisis Real II
    {
        "codigo_curso": "MAT111",
        "nombre": "Análisis Real II",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT110"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Análisis Complejo
    {
        "codigo_curso": "MAT112",
        "nombre": "Análisis Complejo",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT108", "MAT110"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Análisis Numérico
    {
        "codigo_curso": "MAT113",
        "nombre": "Análisis Numérico",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT107"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Teoría de la Medida e Integración
    {
        "codigo_curso": "MAT114",
        "nombre": "Teoría de la Medida e Integración",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT111"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Algebra
    {
        "codigo_curso": "MAT115",
        "nombre": "Algebra",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Algebra Lineal
    {
        "codigo_curso": "MAT116",
        "nombre": "Algebra Lineal",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT115"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Algebra Abstracta
    {
        "codigo_curso": "MAT117",
        "nombre": "Algebra Abstracta",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT116"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Estructuras Algebraicas
    {
        "codigo_curso": "MAT118",
        "nombre": "Estructuras Algebraicas",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT116"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Teoría de Grupos
    {
        "codigo_curso": "MAT119",
        "nombre": "Teoría de Grupos",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT117"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Anillos y Módulos
    {
        "codigo_curso": "MAT120",
        "nombre": "Anillos y Módulos",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Cuerpos y Algebras
    {
        "codigo_curso": "MAT121",
        "nombre": "Cuerpos y Algebras",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT120"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Teoría de Galois
    {
        "codigo_curso": "MAT122",
        "nombre": "Teoría de Galois",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["MAT121"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Matemáticas Discretas
    {
        "codigo_curso": "MAT123",
        "nombre": "Matemáticas Discretas",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Geometría I
    {
        "codigo_curso": "MAT124",
        "nombre": "Geometría I",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Geometría II
    {
        "codigo_curso": "MAT125",
        "nombre": "Geometría II",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT124"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Topología General
    {
        "codigo_curso": "MAT126",
        "nombre": "Topología General",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Topología Algebraica
    {
        "codigo_curso": "MAT127",
        "nombre": "Topología Algebraica",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT126", "MAT117"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Topología Diferencial
    {
        "codigo_curso": "MAT128",
        "nombre": "Topología Diferencial",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["MAT126", "MAT125"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Espacios Métricos y Normados
    {
        "codigo_curso": "MAT129",
        "nombre": "Espacios Métricos y Normados",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Análisis Funcional
    {
        "codigo_curso": "MAT130",
        "nombre": "Análisis Funcional",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["MAT129"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Análisis de Fourier
    {
        "codigo_curso": "MAT131",
        "nombre": "Análisis de Fourier",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT105"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ecuaciones Diferenciales Ordinarias I
    {
        "codigo_curso": "MAT132",
        "nombre": "Ecuaciones Diferenciales Ordinarias I",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT104", "MAT116"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ecuaciones Diferenciales Ordinarias II
    {
        "codigo_curso": "MAT133",
        "nombre": "Ecuaciones Diferenciales Ordinarias II",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT132"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ecuaciones en Derivadas Parciales
    {
        "codigo_curso": "MAT134",
        "nombre": "Ecuaciones en Derivadas Parciales",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["MAT133"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Probabilidad y Estadística
    {
        "codigo_curso": "MAT135",
        "nombre": "Probabilidad y Estadística",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Análisis Multivariado
    {
        "codigo_curso": "MAT136",
        "nombre": "Análisis Multivariado",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT135", "MAT116"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Teoría de Probabilidades
    {
        "codigo_curso": "MAT137",
        "nombre": "Teoría de Probabilidades",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT135"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Regresión
    {
        "codigo_curso": "MAT138",
        "nombre": "Regresión",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT135", "MAT116"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Modelos Lineales
    {
        "codigo_curso": "MAT139",
        "nombre": "Modelos Lineales",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["MAT138"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Modelos Lineales Generalizados
    {
        "codigo_curso": "MAT140",
        "nombre": "Modelos Lineales Generalizados",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["MAT139"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Inferencia Estadística I
    {
        "codigo_curso": "MAT141",
        "nombre": "Inferencia Estadística I",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT137"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Inferencia Estadística II
    {
        "codigo_curso": "MAT142",
        "nombre": "Inferencia Estadística II",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT141"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Estadística no Paramétrica
    {
        "codigo_curso": "MAT143",
        "nombre": "Estadística no Paramétrica",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["MAT141"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Muestreo y Encuestas
    {
        "codigo_curso": "MAT144",
        "nombre": "Muestreo y Encuestas",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["MAT135"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Series de Tiempo
    {
        "codigo_curso": "MAT145",
        "nombre": "Series de Tiempo",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["MAT138"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Análisis Bayesiano
    {
        "codigo_curso": "MAT146",
        "nombre": "Análisis Bayesiano",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["MAT141"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Procesos Estocásticos
    {
        "codigo_curso": "MAT147",
        "nombre": "Procesos Estocásticos",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["MAT137"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Optimización Lineal
    {
        "codigo_curso": "MAT148",
        "nombre": "Optimización Lineal",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT116"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Optimización No Lineal
    {
        "codigo_curso": "MAT149",
        "nombre": "Optimización No Lineal",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["MAT148", "MAT105"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Elementos Finitos
    {
        "codigo_curso": "MAT150",
        "nombre": "Elementos Finitos",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["MAT107", "MAT133"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Sistemas Dinámicos
    {
        "codigo_curso": "MAT151",
        "nombre": "Sistemas Dinámicos",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["MAT133"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Análisis Espectral
    {
        "codigo_curso": "MAT152",
        "nombre": "Análisis Espectral",
        "departamento": "MAT",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["MAT130"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Introducción a la Física
    {
        "codigo_curso": "FIS100",
        "nombre": "Introducción a la Física",
        "departamento": "FIS",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Física Mecánica
    {
        "codigo_curso": "FIS101",
        "nombre": "Física Mecánica",
        "departamento": "FIS",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Mecánica Solidos Rígidos I
    {
        "codigo_curso": "FIS102",
        "nombre": "Mecánica Solidos Rígidos I",
        "departamento": "FIS",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FIS101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Mecánica Solidos Rígidos II
    {
        "codigo_curso": "FIS103",
        "nombre": "Mecánica Solidos Rígidos II",
        "departamento": "FIS",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FIS102"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Mecánica Clásica I
    {
        "codigo_curso": "FIS104",
        "nombre": "Mecánica Clásica I",
        "departamento": "FIS",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FIS101", "MAT104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Mecánica Clásica II
    {
        "codigo_curso": "FIS105",
        "nombre": "Mecánica Clásica II",
        "departamento": "FIS",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FIS104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Electromagnetismo I
    {
        "codigo_curso": "FIS106",
        "nombre": "Electromagnetismo I",
        "departamento": "FIS",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FIS101", "MAT104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Electromagnetismo II
    {
        "codigo_curso": "FIS107",
        "nombre": "Electromagnetismo II",
        "departamento": "FIS",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FIS106"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Electrodinámica I
    {
        "codigo_curso": "FIS108",
        "nombre": "Electrodinámica I",
        "departamento": "FIS",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FIS107"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Electrodinámica II
    {
        "codigo_curso": "FIS109",
        "nombre": "Electrodinámica II",
        "departamento": "FIS",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FIS108"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Termodinámica
    {
        "codigo_curso": "FIS110",
        "nombre": "Termodinámica",
        "departamento": "FIS",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FIS101", "MAT104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Física-Matemática I
    {
        "codigo_curso": "FIS111",
        "nombre": "Física-Matemática I",
        "departamento": "FIS",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT105"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Física-Matemática II
    {
        "codigo_curso": "FIS112",
        "nombre": "Física-Matemática II",
        "departamento": "FIS",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FIS111"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Física-Matemática III
    {
        "codigo_curso": "FIS113",
        "nombre": "Física-Matemática III",
        "departamento": "FIS",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FIS112"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Óptica
    {
        "codigo_curso": "FIS114",
        "nombre": "Óptica",
        "departamento": "FIS",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FIS107"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ondas y Vibraciones
    {
        "codigo_curso": "FIS115",
        "nombre": "Ondas y Vibraciones",
        "departamento": "FIS",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FIS101", "MAT104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Introducción a la Mecánica Cuántica
    {
        "codigo_curso": "FIS116",
        "nombre": "Introducción a la Mecánica Cuántica",
        "departamento": "FIS",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["FIS115", "MAT116"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Mecánica Cuántica I
    {
        "codigo_curso": "FIS117",
        "nombre": "Mecánica Cuántica I",
        "departamento": "FIS",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["FIS116"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Mecánica Cuántica II
    {
        "codigo_curso": "FIS118",
        "nombre": "Mecánica Cuántica II",
        "departamento": "FIS",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["FIS117"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Mecánica de Fluidos
    {
        "codigo_curso": "FIS119",
        "nombre": "Mecánica de Fluidos",
        "departamento": "FIS",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FIS101", "MAT105"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Física Estadística
    {
        "codigo_curso": "FIS120",
        "nombre": "Física Estadística",
        "departamento": "FIS",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["FIS110", "FIS116"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Física del Estado Solido
    {
        "codigo_curso": "FIS121",
        "nombre": "Física del Estado Solido",
        "departamento": "FIS",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["FIS117"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Física Contemporánea I
    {
        "codigo_curso": "FIS122",
        "nombre": "Física Contemporánea I",
        "departamento": "FIS",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["FIS116"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Física Contemporánea II
    {
        "codigo_curso": "FIS123",
        "nombre": "Física Contemporánea II",
        "departamento": "FIS",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["FIS122"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Física Molecular
    {
        "codigo_curso": "FIS124",
        "nombre": "Física Molecular",
        "departamento": "FIS",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["FIS117"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Introducción a las Química
    {
        "codigo_curso": "QUI100",
        "nombre": "Introducción a las Química",
        "departamento": "QUI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Química General I
    {
        "codigo_curso": "QUI101",
        "nombre": "Química General I",
        "departamento": "QUI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Química General II
    {
        "codigo_curso": "QUI102",
        "nombre": "Química General II",
        "departamento": "QUI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["QUI101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Química Orgánica I
    {
        "codigo_curso": "QUI103",
        "nombre": "Química Orgánica I",
        "departamento": "QUI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["QUI102"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Química Orgánica II
    {
        "codigo_curso": "QUI104",
        "nombre": "Química Orgánica II",
        "departamento": "QUI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["QUI103"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Química Orgánica III
    {
        "codigo_curso": "QUI105",
        "nombre": "Química Orgánica III",
        "departamento": "QUI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["QUI104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Química Analítica
    {
        "codigo_curso": "QUI106",
        "nombre": "Química Analítica",
        "departamento": "QUI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["QUI102"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Química Inorgánica I
    {
        "codigo_curso": "QUI107",
        "nombre": "Química Inorgánica I",
        "departamento": "QUI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["QUI102"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Química Inorgánica II
    {
        "codigo_curso": "QUI108",
        "nombre": "Química Inorgánica II",
        "departamento": "QUI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["QUI107"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Termodinámica de Procesos
    {
        "codigo_curso": "QUI109",
        "nombre": "Termodinámica de Procesos",
        "departamento": "QUI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["QUI102", "MAT104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Reactores Químicos
    {
        "codigo_curso": "QUI110",
        "nombre": "Reactores Químicos",
        "departamento": "QUI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["QUI109"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Bio-Reactores
    {
        "codigo_curso": "QUI111",
        "nombre": "Bio-Reactores",
        "departamento": "QUI",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["QUI110"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Dinámica y Control de Procesos
    {
        "codigo_curso": "QUI112",
        "nombre": "Dinámica y Control de Procesos",
        "departamento": "QUI",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["QUI110"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Síntesis y Optimización de Procesos
    {
        "codigo_curso": "QUI113",
        "nombre": "Síntesis y Optimización de Procesos",
        "departamento": "QUI",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["QUI112"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Operaciones de Separación
    {
        "codigo_curso": "QUI114",
        "nombre": "Operaciones de Separación",
        "departamento": "QUI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["QUI109"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Metalurgia
    {
        "codigo_curso": "QUI115",
        "nombre": "Metalurgia",
        "departamento": "QUI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["QUI109"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Electroquímica
    {
        "codigo_curso": "QUI116",
        "nombre": "Electroquímica",
        "departamento": "QUI",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["QUI106"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Físico-Química I
    {
        "codigo_curso": "QUI117",
        "nombre": "Físico-Química I",
        "departamento": "QUI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["QUI102", "MAT104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Físico-Química II
    {
        "codigo_curso": "QUI118",
        "nombre": "Físico-Química II",
        "departamento": "QUI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["QUI117"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Cinética de los Gases
    {
        "codigo_curso": "QUI119",
        "nombre": "Cinética de los Gases",
        "departamento": "QUI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Química Ambiental
    {
        "codigo_curso": "QUI120",
        "nombre": "Química Ambiental",
        "departamento": "QUI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["QUI106"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Química de los Materiales
    {
        "codigo_curso": "QUI121",
        "nombre": "Química de los Materiales",
        "departamento": "QUI",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["QUI107"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ciencia de los Materiales
    {
        "codigo_curso": "QUI122",
        "nombre": "Ciencia de los Materiales",
        "departamento": "QUI",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Quimiometria
    {
        "codigo_curso": "QUI123",
        "nombre": "Quimiometria",
        "departamento": "QUI",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["QUI106", "MAT135"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Análisis Instrumental (Física)
    {
        "codigo_curso": "QUI124",
        "nombre": "Análisis Instrumental (Física)",
        "departamento": "QUI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FIS106"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Análisis Instrumental (Química)
    {
        "codigo_curso": "QUI125",
        "nombre": "Análisis Instrumental (Química)",
        "departamento": "QUI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["QUI106"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Análisis Instrumental (Biología)
    {
        "codigo_curso": "QUI126",
        "nombre": "Análisis Instrumental (Biología)",
        "departamento": "QUI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["BIO104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Introducción a la Biología
    {
        "codigo_curso": "BIO100",
        "nombre": "Introducción a la Biología",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Biología General I
    {
        "codigo_curso": "BIO101",
        "nombre": "Biología General I",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Biología General II
    {
        "codigo_curso": "BIO102",
        "nombre": "Biología General II",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["BIO101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ambiente y Vida
    {
        "codigo_curso": "BIO103",
        "nombre": "Ambiente y Vida",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Biología Celular
    {
        "codigo_curso": "BIO104",
        "nombre": "Biología Celular",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Bioinorgánica
    {
        "codigo_curso": "BIO105",
        "nombre": "Bioinorgánica",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["BIO104", "QUI102"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Diversidad Vegetal I
    {
        "codigo_curso": "BIO106",
        "nombre": "Diversidad Vegetal I",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["BIO101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Diversidad Vegetal II
    {
        "codigo_curso": "BIO107",
        "nombre": "Diversidad Vegetal II",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["BIO106"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Diversidad Vegetal III
    {
        "codigo_curso": "BIO108",
        "nombre": "Diversidad Vegetal III",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["BIO107"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Diversidad Animal I
    {
        "codigo_curso": "BIO109",
        "nombre": "Diversidad Animal I",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["BIO101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Diversidad Animal II
    {
        "codigo_curso": "BIO110",
        "nombre": "Diversidad Animal II",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["BIO109"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Diversidad Animal III
    {
        "codigo_curso": "BIO111",
        "nombre": "Diversidad Animal III",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["BIO110"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Bioestadística I
    {
        "codigo_curso": "BIO112",
        "nombre": "Bioestadística I",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT135"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Bioestadística II
    {
        "codigo_curso": "BIO113",
        "nombre": "Bioestadística II",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["BIO112"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Bioquímica
    {
        "codigo_curso": "BIO114",
        "nombre": "Bioquímica",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["BIO104", "QUI103"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Biodiversidad
    {
        "codigo_curso": "BIO115",
        "nombre": "Biodiversidad",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["BIO103"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Genética
    {
        "codigo_curso": "BIO116",
        "nombre": "Genética",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["BIO104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Genoma
    {
        "codigo_curso": "BIO117",
        "nombre": "Genoma",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["BIO116"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Evolución
    {
        "codigo_curso": "BIO118",
        "nombre": "Evolución",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["BIO116"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Microbiología General
    {
        "codigo_curso": "BIO119",
        "nombre": "Microbiología General",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["BIO104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Biología Molecular
    {
        "codigo_curso": "BIO120",
        "nombre": "Biología Molecular",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["BIO114", "BIO116"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Fundamentos de Geociencias
    {
        "codigo_curso": "BIO121",
        "nombre": "Fundamentos de Geociencias",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ecología
    {
        "codigo_curso": "BIO122",
        "nombre": "Ecología",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["BIO103"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Fisiología Vegetal
    {
        "codigo_curso": "BIO123",
        "nombre": "Fisiología Vegetal",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["BIO106"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Fisiología Animal
    {
        "codigo_curso": "BIO124",
        "nombre": "Fisiología Animal",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["BIO109"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Biogeografía
    {
        "codigo_curso": "BIO125",
        "nombre": "Biogeografía",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["BIO122"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Conservación de Recursos Naturales
    {
        "codigo_curso": "BIO126",
        "nombre": "Conservación de Recursos Naturales",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["BIO122"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Impacto Ambiental
    {
        "codigo_curso": "BIO127",
        "nombre": "Impacto Ambiental",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["BIO122"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Biología Marina
    {
        "codigo_curso": "BIO128",
        "nombre": "Biología Marina",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["BIO102"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Biodiversidad Marina
    {
        "codigo_curso": "BIO129",
        "nombre": "Biodiversidad Marina",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["BIO128"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Botánica
    {
        "codigo_curso": "BIO130",
        "nombre": "Botánica",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["BIO106"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Botánica Marina
    {
        "codigo_curso": "BIO131",
        "nombre": "Botánica Marina",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["BIO128"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Zoología
    {
        "codigo_curso": "BIO132",
        "nombre": "Zoología",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["BIO101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Zoología Marina
    {
        "codigo_curso": "BIO133",
        "nombre": "Zoología Marina",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["BIO128", "BIO132"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Biología de Recursos
    {
        "codigo_curso": "BIO134",
        "nombre": "Biología de Recursos",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["BIO122"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Oceanografía General
    {
        "codigo_curso": "BIO135",
        "nombre": "Oceanografía General",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["BIO121"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Oceanografía Biológica
    {
        "codigo_curso": "BIO136",
        "nombre": "Oceanografía Biológica",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["BIO135"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Biología Pesquera
    {
        "codigo_curso": "BIO137",
        "nombre": "Biología Pesquera",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["BIO134"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ecología Marina
    {
        "codigo_curso": "BIO138",
        "nombre": "Ecología Marina",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["BIO122", "BIO128"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Conservación Marina
    {
        "codigo_curso": "BIO139",
        "nombre": "Conservación Marina",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["BIO138"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Microbiología Marina
    {
        "codigo_curso": "BIO140",
        "nombre": "Microbiología Marina",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["BIO119", "BIO128"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Genética de Organismos Marinos
    {
        "codigo_curso": "BIO141",
        "nombre": "Genética de Organismos Marinos",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["BIO116", "BIO128"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Acuicultura
    {
        "codigo_curso": "BIO142",
        "nombre": "Acuicultura",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["BIO128"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Biofísica
    {
        "codigo_curso": "BIO143",
        "nombre": "Biofísica",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["BIO104", "FIS101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Inmunología
    {
        "codigo_curso": "BIO144",
        "nombre": "Inmunología",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["BIO119"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Hematología
    {
        "codigo_curso": "BIO145",
        "nombre": "Hematología",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["BIO144"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Biometría
    {
        "codigo_curso": "BIO146",
        "nombre": "Biometría",
        "departamento": "BIO",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["BIO113"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Introducción a la Astronomía
    {
        "codigo_curso": "AST100",
        "nombre": "Introducción a la Astronomía",
        "departamento": "AST",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Astronomía I
    {
        "codigo_curso": "AST101",
        "nombre": "Astronomía I",
        "departamento": "AST",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Astronomía II
    {
        "codigo_curso": "AST102",
        "nombre": "Astronomía II",
        "departamento": "AST",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AST101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Fronteras de la Astronomía
    {
        "codigo_curso": "AST103",
        "nombre": "Fronteras de la Astronomía",
        "departamento": "AST",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["AST102"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Astronomía Practica I
    {
        "codigo_curso": "AST104",
        "nombre": "Astronomía Practica I",
        "departamento": "AST",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AST101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Astronomía Practica II
    {
        "codigo_curso": "AST105",
        "nombre": "Astronomía Practica II",
        "departamento": "AST",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AST104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Astrofísica General
    {
        "codigo_curso": "AST106",
        "nombre": "Astrofísica General",
        "departamento": "AST",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AST102"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Astrofísica Estelar
    {
        "codigo_curso": "AST107",
        "nombre": "Astrofísica Estelar",
        "departamento": "AST",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AST106"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Astrofísica Galáctica
    {
        "codigo_curso": "AST108",
        "nombre": "Astrofísica Galáctica",
        "departamento": "AST",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AST107"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Astrofísica Extragaláctica
    {
        "codigo_curso": "AST109",
        "nombre": "Astrofísica Extragaláctica",
        "departamento": "AST",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AST108"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Astronomía Teórica Computacional
    {
        "codigo_curso": "AST110",
        "nombre": "Astronomía Teórica Computacional",
        "departamento": "AST",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["AST106"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Radioastronomía
    {
        "codigo_curso": "AST111",
        "nombre": "Radioastronomía",
        "departamento": "AST",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["AST106"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Cosmología
    {
        "codigo_curso": "AST112",
        "nombre": "Cosmología",
        "departamento": "AST",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["AST109"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Introducción a las Ciencias
    {
        "codigo_curso": "CBC100",
        "nombre": "Introducción a las Ciencias",
        "departamento": "CBC",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Laboratorio I
    {
        "codigo_curso": "CBC101",
        "nombre": "Laboratorio I",
        "departamento": "CBC",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Laboratorio II
    {
        "codigo_curso": "CBC102",
        "nombre": "Laboratorio II",
        "departamento": "CBC",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["CBC101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Laboratorio III
    {
        "codigo_curso": "CBC103",
        "nombre": "Laboratorio III",
        "departamento": "CBC",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["CBC102"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Laboratorio IV
    {
        "codigo_curso": "CBC104",
        "nombre": "Laboratorio IV",
        "departamento": "CBC",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["CBC103"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Laboratorio V
    {
        "codigo_curso": "CBC105",
        "nombre": "Laboratorio V",
        "departamento": "CBC",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["CBC104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Laboratorio VI
    {
        "codigo_curso": "CBC106",
        "nombre": "Laboratorio VI",
        "departamento": "CBC",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["CBC105"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Laboratorio VII
    {
        "codigo_curso": "CBC107",
        "nombre": "Laboratorio VII",
        "departamento": "CBC",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["CBC106"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Metodología de la Investigación
    {
        "codigo_curso": "CBC108",
        "nombre": "Metodología de la Investigación",
        "departamento": "CBC",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Investigación Científica
    {
        "codigo_curso": "CBC109",
        "nombre": "Investigación Científica",
        "departamento": "CBC",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["CBC108"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Introducción a la Programación
    {
        "codigo_curso": "INF100",
        "nombre": "Introducción a la Programación",
        "departamento": "INF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Programación
    {
        "codigo_curso": "INF101",
        "nombre": "Programación",
        "departamento": "INF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["INF100"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Programación Avanzada
    {
        "codigo_curso": "INF102",
        "nombre": "Programación Avanzada",
        "departamento": "INF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["INF101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Base de Datos
    {
        "codigo_curso": "INF103",
        "nombre": "Base de Datos",
        "departamento": "INF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["INF101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Estructura de Datos
    {
        "codigo_curso": "INF104",
        "nombre": "Estructura de Datos",
        "departamento": "INF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["INF102"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Lógica para Ciencia de la Computación
    {
        "codigo_curso": "INF105",
        "nombre": "Lógica para Ciencia de la Computación",
        "departamento": "INF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["INF101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Arquitectura de Computadores
    {
        "codigo_curso": "INF106",
        "nombre": "Arquitectura de Computadores",
        "departamento": "INF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["INF101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Estructuras Discretas
    {
        "codigo_curso": "INF107",
        "nombre": "Estructuras Discretas",
        "departamento": "INF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["INF101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Teoría de la Computación
    {
        "codigo_curso": "INF108",
        "nombre": "Teoría de la Computación",
        "departamento": "INF",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["INF107"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Sistemas Operativos
    {
        "codigo_curso": "INF109",
        "nombre": "Sistemas Operativos",
        "departamento": "INF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["INF106"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Diseño y Análisis de Algoritmos
    {
        "codigo_curso": "INF110",
        "nombre": "Diseño y Análisis de Algoritmos",
        "departamento": "INF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["INF104", "INF107"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Sistemas de Información
    {
        "codigo_curso": "INF111",
        "nombre": "Sistemas de Información",
        "departamento": "INF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["INF103"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ingeniería de Software I
    {
        "codigo_curso": "INF112",
        "nombre": "Ingeniería de Software I",
        "departamento": "INF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["INF102"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ingeniería de Software II
    {
        "codigo_curso": "INF113",
        "nombre": "Ingeniería de Software II",
        "departamento": "INF",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["INF112"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Inteligencia Artificial
    {
        "codigo_curso": "INF114",
        "nombre": "Inteligencia Artificial",
        "departamento": "INF",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["INF110"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Redes
    {
        "codigo_curso": "INF115",
        "nombre": "Redes",
        "departamento": "INF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["INF106"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Redes Avanzadas
    {
        "codigo_curso": "INF116",
        "nombre": "Redes Avanzadas",
        "departamento": "INF",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["INF115"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Sistemas Distribuidos
    {
        "codigo_curso": "INF117",
        "nombre": "Sistemas Distribuidos",
        "departamento": "INF",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["INF109", "INF115"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Gestión de la Información I
    {
        "codigo_curso": "INF118",
        "nombre": "Gestión de la Información I",
        "departamento": "INF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["INF103"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Gestión de la Información II
    {
        "codigo_curso": "INF119",
        "nombre": "Gestión de la Información II",
        "departamento": "INF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["INF118"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Data Science
    {
        "codigo_curso": "INF120",
        "nombre": "Data Science",
        "departamento": "INF",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["INF119", "MAT135"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Data Engineer
    {
        "codigo_curso": "INF121",
        "nombre": "Data Engineer",
        "departamento": "INF",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["INF119"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Data Mining
    {
        "codigo_curso": "INF122",
        "nombre": "Data Mining",
        "departamento": "INF",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["INF120"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ciber Seguridad
    {
        "codigo_curso": "INF123",
        "nombre": "Ciber Seguridad",
        "departamento": "INF",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["INF115"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Tecnologías de la información
    {
        "codigo_curso": "IND100",
        "nombre": "Tecnologías de la información",
        "departamento": "IND",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Investigación de Operaciones I
    {
        "codigo_curso": "IND101",
        "nombre": "Investigación de Operaciones I",
        "departamento": "IND",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT116"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Investigación de Operaciones II
    {
        "codigo_curso": "IND102",
        "nombre": "Investigación de Operaciones II",
        "departamento": "IND",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["IND101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Gestión de Operaciones I
    {
        "codigo_curso": "IND103",
        "nombre": "Gestión de Operaciones I",
        "departamento": "IND",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["IND100"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Gestión de Operaciones II
    {
        "codigo_curso": "IND104",
        "nombre": "Gestión de Operaciones II",
        "departamento": "IND",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["IND103"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Control de Calidad
    {
        "codigo_curso": "IND105",
        "nombre": "Control de Calidad",
        "departamento": "IND",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT135"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Simulación y Optimización
    {
        "codigo_curso": "IND106",
        "nombre": "Simulación y Optimización",
        "departamento": "IND",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["IND102"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Control de Gestión
    {
        "codigo_curso": "IND107",
        "nombre": "Control de Gestión",
        "departamento": "IND",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["IND104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Business Intelligence
    {
        "codigo_curso": "IND108",
        "nombre": "Business Intelligence",
        "departamento": "IND",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["IND100"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Marketing
    {
        "codigo_curso": "IND109",
        "nombre": "Marketing",
        "departamento": "IND",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Propiedad Intelectual
    {
        "codigo_curso": "IND110",
        "nombre": "Propiedad Intelectual",
        "departamento": "IND",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Inteligencia Competitiva
    {
        "codigo_curso": "IND111",
        "nombre": "Inteligencia Competitiva",
        "departamento": "IND",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["IND108"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Teoría Organizacional
    {
        "codigo_curso": "IND112",
        "nombre": "Teoría Organizacional",
        "departamento": "IND",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Maquinas Eléctricas
    {
        "codigo_curso": "IND113",
        "nombre": "Maquinas Eléctricas",
        "departamento": "IND",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FIS101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Emprendimiento
    {
        "codigo_curso": "IND114",
        "nombre": "Emprendimiento",
        "departamento": "IND",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["CIC101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Fundamentos de Administración
    {
        "codigo_curso": "IND115",
        "nombre": "Fundamentos de Administración",
        "departamento": "IND",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Consultoría de Empresas
    {
        "codigo_curso": "IND116",
        "nombre": "Consultoría de Empresas",
        "departamento": "IND",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["IND112"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller de Aplicación Industrial
    {
        "codigo_curso": "IND117",
        "nombre": "Taller de Aplicación Industrial",
        "departamento": "IND",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["IND104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Optimización
    {
        "codigo_curso": "IND118",
        "nombre": "Optimización",
        "departamento": "IND",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["IND102"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ecommerce & E Business
    {
        "codigo_curso": "IND119",
        "nombre": "Ecommerce & E Business",
        "departamento": "IND",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["IND109"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Gestión Estratégica
    {
        "codigo_curso": "IND120",
        "nombre": "Gestión Estratégica",
        "departamento": "IND",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["IND115"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Estática
    {
        "codigo_curso": "ICV100",
        "nombre": "Estática",
        "departamento": "ICV",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FIS101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Dinámica
    {
        "codigo_curso": "ICV101",
        "nombre": "Dinámica",
        "departamento": "ICV",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ICV100"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Geomática
    {
        "codigo_curso": "ICV102",
        "nombre": "Geomática",
        "departamento": "ICV",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Materiales de Construcción
    {
        "codigo_curso": "ICV103",
        "nombre": "Materiales de Construcción",
        "departamento": "ICV",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Resistencia de Materiales
    {
        "codigo_curso": "ICV104",
        "nombre": "Resistencia de Materiales",
        "departamento": "ICV",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ICV100"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Análisis Estructural
    {
        "codigo_curso": "ICV105",
        "nombre": "Análisis Estructural",
        "departamento": "ICV",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ICV104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Geotecnia
    {
        "codigo_curso": "ICV106",
        "nombre": "Geotecnia",
        "departamento": "ICV",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ICV111"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Hidráulica
    {
        "codigo_curso": "ICV107",
        "nombre": "Hidráulica",
        "departamento": "ICV",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ICV101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ingeniería del Hormigón
    {
        "codigo_curso": "ICV108",
        "nombre": "Ingeniería del Hormigón",
        "departamento": "ICV",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ICV103"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Sistemas de Transporte
    {
        "codigo_curso": "ICV109",
        "nombre": "Sistemas de Transporte",
        "departamento": "ICV",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Hormigón Armado
    {
        "codigo_curso": "ICV110",
        "nombre": "Hormigón Armado",
        "departamento": "ICV",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ICV104", "ICV108"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Mecánica de Suelos
    {
        "codigo_curso": "ICV111",
        "nombre": "Mecánica de Suelos",
        "departamento": "ICV",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ICV103"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Hidrología
    {
        "codigo_curso": "ICV112",
        "nombre": "Hidrología",
        "departamento": "ICV",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ICV107"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Infraestructura de Transporte
    {
        "codigo_curso": "ICV113",
        "nombre": "Infraestructura de Transporte",
        "departamento": "ICV",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ICV109"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ingeniería Antisísmica
    {
        "codigo_curso": "ICV114",
        "nombre": "Ingeniería Antisísmica",
        "departamento": "ICV",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["ICV105"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Fundaciones
    {
        "codigo_curso": "ICV115",
        "nombre": "Fundaciones",
        "departamento": "ICV",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["ICV106"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ingeniería Ambiental
    {
        "codigo_curso": "ICV116",
        "nombre": "Ingeniería Ambiental",
        "departamento": "ICV",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["ICV112"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Dibujo Industrial
    {
        "codigo_curso": "ICV117",
        "nombre": "Dibujo Industrial",
        "departamento": "ICV",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // BIM
    {
        "codigo_curso": "ICV118",
        "nombre": "BIM",
        "departamento": "ICV",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["ICV117"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Electrónica
    {
        "codigo_curso": "IEL100",
        "nombre": "Electrónica",
        "departamento": "IEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Teoría de Circuitos I
    {
        "codigo_curso": "IEL101",
        "nombre": "Teoría de Circuitos I",
        "departamento": "IEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["IEL100"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Teoría de Circuitos II
    {
        "codigo_curso": "IEL102",
        "nombre": "Teoría de Circuitos II",
        "departamento": "IEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["IEL101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Electrónica de Potencia
    {
        "codigo_curso": "IEL103",
        "nombre": "Electrónica de Potencia",
        "departamento": "IEL",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["IEL102"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Semi Conductores
    {
        "codigo_curso": "IEL104",
        "nombre": "Semi Conductores",
        "departamento": "IEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["IEL100"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Circuitos Digitales
    {
        "codigo_curso": "IEL105",
        "nombre": "Circuitos Digitales",
        "departamento": "IEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Sistemas Lineales Dinámicos
    {
        "codigo_curso": "IEL106",
        "nombre": "Sistemas Lineales Dinámicos",
        "departamento": "IEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["IEL101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Sistemas de Control I
    {
        "codigo_curso": "IEL107",
        "nombre": "Sistemas de Control I",
        "departamento": "IEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["IEL106"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Sistemas de Control II
    {
        "codigo_curso": "IEL108",
        "nombre": "Sistemas de Control II",
        "departamento": "IEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["IEL107"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Networking I
    {
        "codigo_curso": "IEL109",
        "nombre": "Networking I",
        "departamento": "IEL",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["IEL105"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Networking II
    {
        "codigo_curso": "IEL110",
        "nombre": "Networking II",
        "departamento": "IEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["IEL109"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Redes de Corriente Alterna
    {
        "codigo_curso": "IEL111",
        "nombre": "Redes de Corriente Alterna",
        "departamento": "IEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["IEL102"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller de Sistemas Electrónicos
    {
        "codigo_curso": "IEL112",
        "nombre": "Taller de Sistemas Electrónicos",
        "departamento": "IEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["IEL104", "IEL105"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Redes de Datos
    {
        "codigo_curso": "IEL113",
        "nombre": "Redes de Datos",
        "departamento": "IEL",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["IEL110"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Balance de Materia y Energía
    {
        "codigo_curso": "PRI100",
        "nombre": "Balance de Materia y Energía",
        "departamento": "PRI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Operaciones Unitarias
    {
        "codigo_curso": "PRI101",
        "nombre": "Operaciones Unitarias",
        "departamento": "PRI",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["PRI100"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Procesos Industriales
    {
        "codigo_curso": "PRI102",
        "nombre": "Procesos Industriales",
        "departamento": "PRI",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Transferencia de Calor
    {
        "codigo_curso": "PRI103",
        "nombre": "Transferencia de Calor",
        "departamento": "PRI",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["PRI100"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Transferencia de Masa
    {
        "codigo_curso": "PRI104",
        "nombre": "Transferencia de Masa",
        "departamento": "PRI",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["PRI103"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Fenómenos de Transporte
    {
        "codigo_curso": "PRI105",
        "nombre": "Fenómenos de Transporte",
        "departamento": "PRI",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["PRI103"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Procesos de Fabricación
    {
        "codigo_curso": "MEC100",
        "nombre": "Procesos de Fabricación",
        "departamento": "MEC",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Procesos de Manufacturas
    {
        "codigo_curso": "MEC101",
        "nombre": "Procesos de Manufacturas",
        "departamento": "MEC",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MEC100"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Materiales para Ingeniería
    {
        "codigo_curso": "MEC102",
        "nombre": "Materiales para Ingeniería",
        "departamento": "MEC",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Sistemas Modernos de Manufactura
    {
        "codigo_curso": "MEC103",
        "nombre": "Sistemas Modernos de Manufactura",
        "departamento": "MEC",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["MEC101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Electromecánica
    {
        "codigo_curso": "MEC104",
        "nombre": "Electromecánica",
        "departamento": "MEC",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MEC116"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Mecánica Computacional
    {
        "codigo_curso": "MEC105",
        "nombre": "Mecánica Computacional",
        "departamento": "MEC",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["MEC115"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Dinámica de Maquinas
    {
        "codigo_curso": "MEC106",
        "nombre": "Dinámica de Maquinas",
        "departamento": "MEC",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MEC110"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Desarrollo de Productos
    {
        "codigo_curso": "MEC107",
        "nombre": "Desarrollo de Productos",
        "departamento": "MEC",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["MEC102"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Maquinas Termina
    {
        "codigo_curso": "MEC108",
        "nombre": "Maquinas Termina",
        "departamento": "MEC",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FIS110"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Maquinas Hidráulicas
    {
        "codigo_curso": "MEC109",
        "nombre": "Maquinas Hidráulicas",
        "departamento": "MEC",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["FIS119"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Elementos de Maquinas
    {
        "codigo_curso": "MEC110",
        "nombre": "Elementos de Maquinas",
        "departamento": "MEC",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MEC102"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Modelamiento para Mantenimiento
    {
        "codigo_curso": "MEC111",
        "nombre": "Modelamiento para Mantenimiento",
        "departamento": "MEC",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["MEC106"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Diseño de Equipos de Procesos
    {
        "codigo_curso": "MEC112",
        "nombre": "Diseño de Equipos de Procesos",
        "departamento": "MEC",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["MEC110"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Automatización Industrial
    {
        "codigo_curso": "MEC113",
        "nombre": "Automatización Industrial",
        "departamento": "MEC",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["MEC104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Sistemas Mecánicos
    {
        "codigo_curso": "MEC114",
        "nombre": "Sistemas Mecánicos",
        "departamento": "MEC",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["MEC110"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Análisis de Sistemas Dinámicos
    {
        "codigo_curso": "MEC115",
        "nombre": "Análisis de Sistemas Dinámicos",
        "departamento": "MEC",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["MAT133"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Electrotecnia
    {
        "codigo_curso": "MEC116",
        "nombre": "Electrotecnia",
        "departamento": "MEC",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FIS106"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Introducción a la Ingeniería
    {
        "codigo_curso": "CIC100",
        "nombre": "Introducción a la Ingeniería",
        "departamento": "CIC",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Introducción a la Innovación
    {
        "codigo_curso": "CIC101",
        "nombre": "Introducción a la Innovación",
        "departamento": "CIC",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Práctica Profesional
    {
        "codigo_curso": "CIC102",
        "nombre": "Práctica Profesional",
        "departamento": "CIC",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Recursos Humanos
    {
        "codigo_curso": "CIC103",
        "nombre": "Recursos Humanos",
        "departamento": "CIC",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Seminario de Titulación
    {
        "codigo_curso": "CIC104",
        "nombre": "Seminario de Titulación",
        "departamento": "CIC",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Proyecto de Título
    {
        "codigo_curso": "CIC105",
        "nombre": "Proyecto de Título",
        "departamento": "CIC",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["CIC104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Examen de Título
    {
        "codigo_curso": "CIC106",
        "nombre": "Examen de Título",
        "departamento": "CIC",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["CIC104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Economía I
    {
        "codigo_curso": "FEN100",
        "nombre": "Economía I",
        "departamento": "FEN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Economía II
    {
        "codigo_curso": "FEN101",
        "nombre": "Economía II",
        "departamento": "FEN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FEN100"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Economía III
    {
        "codigo_curso": "FEN102",
        "nombre": "Economía III",
        "departamento": "FEN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FEN101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Microeconomía I
    {
        "codigo_curso": "FEN103",
        "nombre": "Microeconomía I",
        "departamento": "FEN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FEN100"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Microeconomía II
    {
        "codigo_curso": "FEN104",
        "nombre": "Microeconomía II",
        "departamento": "FEN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FEN103"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Microeconomía III
    {
        "codigo_curso": "FEN105",
        "nombre": "Microeconomía III",
        "departamento": "FEN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FEN104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Macroeconomía I
    {
        "codigo_curso": "FEN106",
        "nombre": "Macroeconomía I",
        "departamento": "FEN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FEN100"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Macroeconomía II
    {
        "codigo_curso": "FEN107",
        "nombre": "Macroeconomía II",
        "departamento": "FEN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FEN106"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Macroeconomía III
    {
        "codigo_curso": "FEN108",
        "nombre": "Macroeconomía III",
        "departamento": "FEN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FEN107"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Econometría
    {
        "codigo_curso": "FEN109",
        "nombre": "Econometría",
        "departamento": "FEN",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["FEN103", "FEN106"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Evaluación de Proyectos
    {
        "codigo_curso": "FEN110",
        "nombre": "Evaluación de Proyectos",
        "departamento": "FEN",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["FEN116"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Evaluación de Proyectos Sociales
    {
        "codigo_curso": "FEN111",
        "nombre": "Evaluación de Proyectos Sociales",
        "departamento": "FEN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FEN110"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Contabilidad y Finanzas
    {
        "codigo_curso": "FEN112",
        "nombre": "Contabilidad y Finanzas",
        "departamento": "FEN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FEN113"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Contabilidad I
    {
        "codigo_curso": "FEN113",
        "nombre": "Contabilidad I",
        "departamento": "FEN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Contabilidad II
    {
        "codigo_curso": "FEN114",
        "nombre": "Contabilidad II",
        "departamento": "FEN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FEN113"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Costos
    {
        "codigo_curso": "FEN115",
        "nombre": "Costos",
        "departamento": "FEN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FEN114"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Finanzas I
    {
        "codigo_curso": "FEN116",
        "nombre": "Finanzas I",
        "departamento": "FEN",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["FEN113"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Finanzas II
    {
        "codigo_curso": "FEN117",
        "nombre": "Finanzas II",
        "departamento": "FEN",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["FEN116"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Finanzas III
    {
        "codigo_curso": "FEN118",
        "nombre": "Finanzas III",
        "departamento": "FEN",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["FEN117"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ingeniería Económica
    {
        "codigo_curso": "FEN119",
        "nombre": "Ingeniería Económica",
        "departamento": "FEN",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["FEN116"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Economía Matemática
    {
        "codigo_curso": "FEN120",
        "nombre": "Economía Matemática",
        "departamento": "FEN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FEN105"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Control Optimo
    {
        "codigo_curso": "FEN121",
        "nombre": "Control Optimo",
        "departamento": "FEN",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["FEN120"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Práctica Profesional en Economía y Negocios
    {
        "codigo_curso": "FEN122",
        "nombre": "Práctica Profesional en Economía y Negocios",
        "departamento": "FEN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Metodología de la Investigación en Economía y Negocios
    {
        "codigo_curso": "FEN123",
        "nombre": "Metodología de la Investigación en Economía y Negocios",
        "departamento": "FEN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Investigación Aplicada en Economía y Negocios
    {
        "codigo_curso": "FEN124",
        "nombre": "Investigación Aplicada en Economía y Negocios",
        "departamento": "FEN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FEN123"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Seminario de Titulación en Economía y Negocios
    {
        "codigo_curso": "FEN125",
        "nombre": "Seminario de Titulación en Economía y Negocios",
        "departamento": "FEN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Proyecto de Título en Economía y Negocios
    {
        "codigo_curso": "FEN126",
        "nombre": "Proyecto de Título en Economía y Negocios",
        "departamento": "FEN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FEN125"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Examen de Título en Economía y Negocios
    {
        "codigo_curso": "FEN127",
        "nombre": "Examen de Título en Economía y Negocios",
        "departamento": "FEN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["FEN125"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Dibujo I
    {
        "codigo_curso": "AVI100",
        "nombre": "Dibujo I",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Dibujo II
    {
        "codigo_curso": "AVI101",
        "nombre": "Dibujo II",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AVI100"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Dibujo III
    {
        "codigo_curso": "AVI102",
        "nombre": "Dibujo III",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AVI101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Dibujo IV
    {
        "codigo_curso": "AVI103",
        "nombre": "Dibujo IV",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AVI102"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Dibujo V
    {
        "codigo_curso": "AVI104",
        "nombre": "Dibujo V",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AVI103"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Dibujo VI
    {
        "codigo_curso": "AVI105",
        "nombre": "Dibujo VI",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AVI104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Color I
    {
        "codigo_curso": "AVI106",
        "nombre": "Color I",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Color II
    {
        "codigo_curso": "AVI107",
        "nombre": "Color II",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AVI106"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Volumen I
    {
        "codigo_curso": "AVI108",
        "nombre": "Volumen I",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Volumen II
    {
        "codigo_curso": "AVI109",
        "nombre": "Volumen II",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AVI108"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Arte Digital I
    {
        "codigo_curso": "AVI110",
        "nombre": "Arte Digital I",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Arte Digital II
    {
        "codigo_curso": "AVI111",
        "nombre": "Arte Digital II",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["AVI110"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Arte Digital III
    {
        "codigo_curso": "AVI112",
        "nombre": "Arte Digital III",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AVI111"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Forma y Espacio I
    {
        "codigo_curso": "AVI113",
        "nombre": "Forma y Espacio I",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Forma y Espacio II
    {
        "codigo_curso": "AVI114",
        "nombre": "Forma y Espacio II",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AVI113"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Grafica I
    {
        "codigo_curso": "AVI115",
        "nombre": "Grafica I",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Grafica II
    {
        "codigo_curso": "AVI116",
        "nombre": "Grafica II",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AVI115"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Historia del Arte I
    {
        "codigo_curso": "AVI117",
        "nombre": "Historia del Arte I",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Historia del Arte II
    {
        "codigo_curso": "AVI118",
        "nombre": "Historia del Arte II",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AVI117"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Historia del Arte III
    {
        "codigo_curso": "AVI119",
        "nombre": "Historia del Arte III",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AVI118"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Historia del Arte IV
    {
        "codigo_curso": "AVI120",
        "nombre": "Historia del Arte IV",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AVI119"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Historia del Arte V
    {
        "codigo_curso": "AVI121",
        "nombre": "Historia del Arte V",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AVI120"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Historia del Arte VI
    {
        "codigo_curso": "AVI122",
        "nombre": "Historia del Arte VI",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AVI121"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Teoría del Arte
    {
        "codigo_curso": "AVI123",
        "nombre": "Teoría del Arte",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AVI117"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller de Croquis
    {
        "codigo_curso": "AVI124",
        "nombre": "Taller de Croquis",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Noción Proyectual
    {
        "codigo_curso": "AVI125",
        "nombre": "Noción Proyectual",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Recursos Proyectuales
    {
        "codigo_curso": "AVI126",
        "nombre": "Recursos Proyectuales",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Teorías del Análisis Visual
    {
        "codigo_curso": "AVI127",
        "nombre": "Teorías del Análisis Visual",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Arte Moderno
    {
        "codigo_curso": "AVI128",
        "nombre": "Arte Moderno",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AVI119"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Arte Chileno y Latinoamericano
    {
        "codigo_curso": "AVI129",
        "nombre": "Arte Chileno y Latinoamericano",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Arte Chileno Contemporáneo
    {
        "codigo_curso": "AVI130",
        "nombre": "Arte Chileno Contemporáneo",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AVI129"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller de Proyectos de Aplicación
    {
        "codigo_curso": "AVI131",
        "nombre": "Taller de Proyectos de Aplicación",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AVI125"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Arte Contemporáneo
    {
        "codigo_curso": "AVI132",
        "nombre": "Arte Contemporáneo",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["AVI130"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller Producción Visual I
    {
        "codigo_curso": "AVI133",
        "nombre": "Taller Producción Visual I",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller Producción Visual II
    {
        "codigo_curso": "AVI134",
        "nombre": "Taller Producción Visual II",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AVI133"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Teoría de la Producción Visual
    {
        "codigo_curso": "AVI135",
        "nombre": "Teoría de la Producción Visual",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Museología y Mediación
    {
        "codigo_curso": "AVI136",
        "nombre": "Museología y Mediación",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Pensamiento Estético I
    {
        "codigo_curso": "AVI137",
        "nombre": "Pensamiento Estético I",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Pensamiento Estético II
    {
        "codigo_curso": "AVI138",
        "nombre": "Pensamiento Estético II",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AVI137"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Pensamiento Estético III
    {
        "codigo_curso": "AVI139",
        "nombre": "Pensamiento Estético III",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AVI138"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Pensamiento Estético IV
    {
        "codigo_curso": "AVI140",
        "nombre": "Pensamiento Estético IV",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["AVI139"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Teorías de la Imagen
    {
        "codigo_curso": "AVI141",
        "nombre": "Teorías de la Imagen",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Textos de Arte
    {
        "codigo_curso": "AVI142",
        "nombre": "Textos de Arte",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller Central
    {
        "codigo_curso": "AVI143",
        "nombre": "Taller Central",
        "departamento": "AVI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AVI131"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Introducción a la Audición Musical
    {
        "codigo_curso": "AMU100",
        "nombre": "Introducción a la Audición Musical",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Historia de la Música I
    {
        "codigo_curso": "AMU101",
        "nombre": "Historia de la Música I",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Historia de la Música II
    {
        "codigo_curso": "AMU102",
        "nombre": "Historia de la Música II",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AMU101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Historia de la Música III
    {
        "codigo_curso": "AMU103",
        "nombre": "Historia de la Música III",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AMU102"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Historia de la Música IV
    {
        "codigo_curso": "AMU104",
        "nombre": "Historia de la Música IV",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AMU103"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Armonía I
    {
        "codigo_curso": "AMU105",
        "nombre": "Armonía I",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Armonía II
    {
        "codigo_curso": "AMU106",
        "nombre": "Armonía II",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AMU105"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Armonía III
    {
        "codigo_curso": "AMU107",
        "nombre": "Armonía III",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AMU106"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Armonía IV
    {
        "codigo_curso": "AMU108",
        "nombre": "Armonía IV",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AMU107"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller de Teclado I
    {
        "codigo_curso": "AMU109",
        "nombre": "Taller de Teclado I",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller de Teclado II
    {
        "codigo_curso": "AMU110",
        "nombre": "Taller de Teclado II",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AMU109"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller de Teclado III
    {
        "codigo_curso": "AMU111",
        "nombre": "Taller de Teclado III",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AMU110"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller de Teclado IV
    {
        "codigo_curso": "AMU112",
        "nombre": "Taller de Teclado IV",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AMU111"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller de Guitarra I
    {
        "codigo_curso": "AMU113",
        "nombre": "Taller de Guitarra I",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller de Guitarra II
    {
        "codigo_curso": "AMU114",
        "nombre": "Taller de Guitarra II",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AMU113"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller de Guitarra III
    {
        "codigo_curso": "AMU115",
        "nombre": "Taller de Guitarra III",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AMU114"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller de Guitarra IV
    {
        "codigo_curso": "AMU116",
        "nombre": "Taller de Guitarra IV",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AMU115"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller Vocal I
    {
        "codigo_curso": "AMU117",
        "nombre": "Taller Vocal I",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller Vocal II
    {
        "codigo_curso": "AMU118",
        "nombre": "Taller Vocal II",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AMU117"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller Vocal III
    {
        "codigo_curso": "AMU119",
        "nombre": "Taller Vocal III",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AMU118"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Lenguaje Musical I
    {
        "codigo_curso": "AMU120",
        "nombre": "Lenguaje Musical I",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Lenguaje Musical II
    {
        "codigo_curso": "AMU121",
        "nombre": "Lenguaje Musical II",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AMU120"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Lenguaje Musical III
    {
        "codigo_curso": "AMU122",
        "nombre": "Lenguaje Musical III",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AMU121"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Lenguaje Musical IV
    {
        "codigo_curso": "AMU123",
        "nombre": "Lenguaje Musical IV",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AMU122"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Lenguaje Musical V
    {
        "codigo_curso": "AMU124",
        "nombre": "Lenguaje Musical V",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["AMU123"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Lenguaje Musical VI
    {
        "codigo_curso": "AMU125",
        "nombre": "Lenguaje Musical VI",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["AMU124"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Investigación Musical
    {
        "codigo_curso": "AMU126",
        "nombre": "Investigación Musical",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["AMU102"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Culturas Musicales
    {
        "codigo_curso": "AMU127",
        "nombre": "Culturas Musicales",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Polifonía I
    {
        "codigo_curso": "AMU128",
        "nombre": "Polifonía I",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["AMU107"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Polifonía II
    {
        "codigo_curso": "AMU129",
        "nombre": "Polifonía II",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["AMU128"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Docencia Musical I
    {
        "codigo_curso": "AMU130",
        "nombre": "Docencia Musical I",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Docencia Musical II
    {
        "codigo_curso": "AMU131",
        "nombre": "Docencia Musical II",
        "departamento": "AMU",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["AMU130"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Introduccion a la Teoria Literaria
    {
        "codigo_curso": "ALI100",
        "nombre": "Introduccion a la Teoria Literaria",
        "departamento": "ALI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Introducción a la Literatura
    {
        "codigo_curso": "ALI101",
        "nombre": "Introducción a la Literatura",
        "departamento": "ALI",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller de Lectura y Escritura Academica
    {
        "codigo_curso": "ALI102",
        "nombre": "Taller de Lectura y Escritura Academica",
        "departamento": "ALI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Poesia I
    {
        "codigo_curso": "ALI103",
        "nombre": "Poesia I",
        "departamento": "ALI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Poesia II
    {
        "codigo_curso": "ALI104",
        "nombre": "Poesia II",
        "departamento": "ALI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ALI103"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Poesia III
    {
        "codigo_curso": "ALI105",
        "nombre": "Poesia III",
        "departamento": "ALI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ALI104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Poesia IV
    {
        "codigo_curso": "ALI106",
        "nombre": "Poesia IV",
        "departamento": "ALI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ALI105"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Cuentos I
    {
        "codigo_curso": "ALI107",
        "nombre": "Cuentos I",
        "departamento": "ALI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Cuentos II
    {
        "codigo_curso": "ALI108",
        "nombre": "Cuentos II",
        "departamento": "ALI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ALI107"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Cuentos III
    {
        "codigo_curso": "ALI109",
        "nombre": "Cuentos III",
        "departamento": "ALI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ALI108"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Cuentos IV
    {
        "codigo_curso": "ALI110",
        "nombre": "Cuentos IV",
        "departamento": "ALI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ALI109"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Obras Dramatúrgicas I
    {
        "codigo_curso": "ALI111",
        "nombre": "Obras Dramatúrgicas I",
        "departamento": "ALI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Obras Dramatúrgicas II
    {
        "codigo_curso": "ALI112",
        "nombre": "Obras Dramatúrgicas II",
        "departamento": "ALI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ALI111"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Obras Dramatúrgicas III
    {
        "codigo_curso": "ALI113",
        "nombre": "Obras Dramatúrgicas III",
        "departamento": "ALI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ALI112"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Obras Dramatúrgicas IV
    {
        "codigo_curso": "ALI114",
        "nombre": "Obras Dramatúrgicas IV",
        "departamento": "ALI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ALI113"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Novelas I
    {
        "codigo_curso": "ALI115",
        "nombre": "Novelas I",
        "departamento": "ALI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Novelas II
    {
        "codigo_curso": "ALI116",
        "nombre": "Novelas II",
        "departamento": "ALI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ALI115"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Novelas III
    {
        "codigo_curso": "ALI117",
        "nombre": "Novelas III",
        "departamento": "ALI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ALI116"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Novelas IV
    {
        "codigo_curso": "ALI118",
        "nombre": "Novelas IV",
        "departamento": "ALI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ALI117"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Comedia I
    {
        "codigo_curso": "ALI119",
        "nombre": "Comedia I",
        "departamento": "ALI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Comedia II
    {
        "codigo_curso": "ALI120",
        "nombre": "Comedia II",
        "departamento": "ALI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ALI119"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Comedia III
    {
        "codigo_curso": "ALI121",
        "nombre": "Comedia III",
        "departamento": "ALI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ALI120"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Comedia IV
    {
        "codigo_curso": "ALI122",
        "nombre": "Comedia IV",
        "departamento": "ALI",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["ALI121"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ensayos I
    {
        "codigo_curso": "ALI123",
        "nombre": "Ensayos I",
        "departamento": "ALI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ensayos II
    {
        "codigo_curso": "ALI124",
        "nombre": "Ensayos II",
        "departamento": "ALI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ALI123"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ensayos III
    {
        "codigo_curso": "ALI125",
        "nombre": "Ensayos III",
        "departamento": "ALI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ALI124"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ensayos IV
    {
        "codigo_curso": "ALI126",
        "nombre": "Ensayos IV",
        "departamento": "ALI",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["ALI125"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Biografias I
    {
        "codigo_curso": "ALI127",
        "nombre": "Biografias I",
        "departamento": "ALI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Biografias II
    {
        "codigo_curso": "ALI128",
        "nombre": "Biografias II",
        "departamento": "ALI",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ALI127"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Acción y Teatralidad
    {
        "codigo_curso": "ATE100",
        "nombre": "Acción y Teatralidad",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Actuación I: Improvisación Teatral
    {
        "codigo_curso": "ATE101",
        "nombre": "Actuación I: Improvisación Teatral",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Actuación II: Acción y Relato
    {
        "codigo_curso": "ATE102",
        "nombre": "Actuación II: Acción y Relato",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ATE101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Actuación III: Realismo
    {
        "codigo_curso": "ATE103",
        "nombre": "Actuación III: Realismo",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ATE102"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Actuación IV: Teatro Épico
    {
        "codigo_curso": "ATE104",
        "nombre": "Actuación IV: Teatro Épico",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ATE103"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Actuación V: Poéticas Contemporáneas
    {
        "codigo_curso": "ATE105",
        "nombre": "Actuación V: Poéticas Contemporáneas",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ATE104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Actuación VI: Territorios y Espacios Públicos
    {
        "codigo_curso": "ATE106",
        "nombre": "Actuación VI: Territorios y Espacios Públicos",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ATE105"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Actuación VII: Medios Audiovisuales
    {
        "codigo_curso": "ATE107",
        "nombre": "Actuación VII: Medios Audiovisuales",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ATE106"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Movimiento I: Preparación Corporal
    {
        "codigo_curso": "ATE108",
        "nombre": "Movimiento I: Preparación Corporal",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Movimiento II: Acción y Espacio
    {
        "codigo_curso": "ATE109",
        "nombre": "Movimiento II: Acción y Espacio",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ATE108"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Movimiento III: Investigación de Lenguajes Corporales
    {
        "codigo_curso": "ATE110",
        "nombre": "Movimiento III: Investigación de Lenguajes Corporales",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ATE109"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Movimiento IV: Danza Contemporánea
    {
        "codigo_curso": "ATE111",
        "nombre": "Movimiento IV: Danza Contemporánea",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ATE110"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Movimiento V: Técnica Circense
    {
        "codigo_curso": "ATE112",
        "nombre": "Movimiento V: Técnica Circense",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ATE111"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Voz I: Percepción Vocal
    {
        "codigo_curso": "ATE113",
        "nombre": "Voz I: Percepción Vocal",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Voz II: Acción y Palabra
    {
        "codigo_curso": "ATE114",
        "nombre": "Voz II: Acción y Palabra",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ATE113"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Voz III: Interpretación Vocal
    {
        "codigo_curso": "ATE115",
        "nombre": "Voz III: Interpretación Vocal",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ATE114"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Voz IV: Canto
    {
        "codigo_curso": "ATE116",
        "nombre": "Voz IV: Canto",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ATE115"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Voz V: Poéticas Vocales
    {
        "codigo_curso": "ATE117",
        "nombre": "Voz V: Poéticas Vocales",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ATE116"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Doblaje I
    {
        "codigo_curso": "ATE118",
        "nombre": "Doblaje I",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Doblaje II
    {
        "codigo_curso": "ATE119",
        "nombre": "Doblaje II",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ATE118"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Doblaje III
    {
        "codigo_curso": "ATE120",
        "nombre": "Doblaje III",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["ATE119"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Teoría de la Representación
    {
        "codigo_curso": "ATE121",
        "nombre": "Teoría de la Representación",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Análisis Dramatúrgico I
    {
        "codigo_curso": "ATE122",
        "nombre": "Análisis Dramatúrgico I",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Análisis Dramatúrgico II
    {
        "codigo_curso": "ATE123",
        "nombre": "Análisis Dramatúrgico II",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ATE122"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Teoría del Teatro I
    {
        "codigo_curso": "ATE124",
        "nombre": "Teoría del Teatro I",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Teoría del Teatro II
    {
        "codigo_curso": "ATE125",
        "nombre": "Teoría del Teatro II",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ATE124"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller de Dirección
    {
        "codigo_curso": "ATE126",
        "nombre": "Taller de Dirección",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["ATE103"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller de Dramaturgia
    {
        "codigo_curso": "ATE127",
        "nombre": "Taller de Dramaturgia",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Análisis Escénico
    {
        "codigo_curso": "ATE128",
        "nombre": "Análisis Escénico",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Puesta en Escena
    {
        "codigo_curso": "ATE129",
        "nombre": "Puesta en Escena",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["ATE126"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Didáctica del Teatro I
    {
        "codigo_curso": "ATE130",
        "nombre": "Didáctica del Teatro I",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Didáctica del Teatro II
    {
        "codigo_curso": "ATE131",
        "nombre": "Didáctica del Teatro II",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["ATE130"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Investigación Teatral
    {
        "codigo_curso": "ATE132",
        "nombre": "Investigación Teatral",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Investigación en Artes Escénicas
    {
        "codigo_curso": "ATE133",
        "nombre": "Investigación en Artes Escénicas",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Creación Actoral I
    {
        "codigo_curso": "ATE134",
        "nombre": "Creación Actoral I",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Creación Actoral II
    {
        "codigo_curso": "ATE135",
        "nombre": "Creación Actoral II",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ATE134"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Creación Actoral III
    {
        "codigo_curso": "ATE136",
        "nombre": "Creación Actoral III",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["ATE135"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Creación Actoral IV
    {
        "codigo_curso": "ATE137",
        "nombre": "Creación Actoral IV",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["ATE136"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller de Baile
    {
        "codigo_curso": "ATE138",
        "nombre": "Taller de Baile",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Historia del Teatro I
    {
        "codigo_curso": "ATE139",
        "nombre": "Historia del Teatro I",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Historia del Teatro II
    {
        "codigo_curso": "ATE140",
        "nombre": "Historia del Teatro II",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ATE139"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Historia del Teatro III
    {
        "codigo_curso": "ATE141",
        "nombre": "Historia del Teatro III",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["ATE140"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Dramaturgia
    {
        "codigo_curso": "ATE142",
        "nombre": "Dramaturgia",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Apreciación y Teorías del Arte
    {
        "codigo_curso": "ATE143",
        "nombre": "Apreciación y Teorías del Arte",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller de Escenotécnica
    {
        "codigo_curso": "ATE144",
        "nombre": "Taller de Escenotécnica",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller de Maquillaje y Caracterización
    {
        "codigo_curso": "ATE145",
        "nombre": "Taller de Maquillaje y Caracterización",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Teatro Chileno y Latinoamericano
    {
        "codigo_curso": "ATE146",
        "nombre": "Teatro Chileno y Latinoamericano",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Diseño Teatral: Escenografía, Iluminación y Vestuario
    {
        "codigo_curso": "ATE147",
        "nombre": "Diseño Teatral: Escenografía, Iluminación y Vestuario",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Teatro y Educación
    {
        "codigo_curso": "ATE148",
        "nombre": "Teatro y Educación",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Teoría y Estética Teatral
    {
        "codigo_curso": "ATE149",
        "nombre": "Teoría y Estética Teatral",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller de Música y Sonoridad Escénica
    {
        "codigo_curso": "ATE150",
        "nombre": "Taller de Música y Sonoridad Escénica",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller de Radio, Doblaje y Locución
    {
        "codigo_curso": "ATE151",
        "nombre": "Taller de Radio, Doblaje y Locución",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Dirección Teatral
    {
        "codigo_curso": "ATE152",
        "nombre": "Dirección Teatral",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["ATE126"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller de Montaje Teatral
    {
        "codigo_curso": "ATE153",
        "nombre": "Taller de Montaje Teatral",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["ATE129"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller Diseño Escénico
    {
        "codigo_curso": "ATE154",
        "nombre": "Taller Diseño Escénico",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller Gestión y Producción
    {
        "codigo_curso": "ATE155",
        "nombre": "Taller Gestión y Producción",
        "departamento": "ATE",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ingles I
    {
        "codigo_curso": "ENG100",
        "nombre": "Ingles I",
        "departamento": "ENG",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ingles II
    {
        "codigo_curso": "ENG101",
        "nombre": "Ingles II",
        "departamento": "ENG",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["ENG100"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ingles III
    {
        "codigo_curso": "ENG102",
        "nombre": "Ingles III",
        "departamento": "ENG",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["ENG101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ingles IV
    {
        "codigo_curso": "ENG103",
        "nombre": "Ingles IV",
        "departamento": "ENG",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["ENG102"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ingles V
    {
        "codigo_curso": "ENG104",
        "nombre": "Ingles V",
        "departamento": "ENG",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["ENG103"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ingles VI
    {
        "codigo_curso": "ENG105",
        "nombre": "Ingles VI",
        "departamento": "ENG",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["ENG104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Frances I
    {
        "codigo_curso": "FRA100",
        "nombre": "Frances I",
        "departamento": "FRA",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Frances II
    {
        "codigo_curso": "FRA101",
        "nombre": "Frances II",
        "departamento": "FRA",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["FRA100"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Frances III
    {
        "codigo_curso": "FRA102",
        "nombre": "Frances III",
        "departamento": "FRA",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["FRA101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Frances IV
    {
        "codigo_curso": "FRA103",
        "nombre": "Frances IV",
        "departamento": "FRA",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["FRA102"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Frances V
    {
        "codigo_curso": "FRA104",
        "nombre": "Frances V",
        "departamento": "FRA",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["FRA103"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Frances VI
    {
        "codigo_curso": "FRA105",
        "nombre": "Frances VI",
        "departamento": "FRA",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["FRA104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Italiano I
    {
        "codigo_curso": "ITA100",
        "nombre": "Italiano I",
        "departamento": "ITA",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Italiano II
    {
        "codigo_curso": "ITA101",
        "nombre": "Italiano II",
        "departamento": "ITA",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["ITA100"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Italiano III
    {
        "codigo_curso": "ITA102",
        "nombre": "Italiano III",
        "departamento": "ITA",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["ITA101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Italiano IV
    {
        "codigo_curso": "ITA103",
        "nombre": "Italiano IV",
        "departamento": "ITA",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["ITA102"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Italiano V
    {
        "codigo_curso": "ITA104",
        "nombre": "Italiano V",
        "departamento": "ITA",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["ITA103"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Italiano VI
    {
        "codigo_curso": "ITA105",
        "nombre": "Italiano VI",
        "departamento": "ITA",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["ITA104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Chino I
    {
        "codigo_curso": "CHI100",
        "nombre": "Chino I",
        "departamento": "CHI",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Chino II
    {
        "codigo_curso": "CHI101",
        "nombre": "Chino II",
        "departamento": "CHI",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["CHI100"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Chino III
    {
        "codigo_curso": "CHI102",
        "nombre": "Chino III",
        "departamento": "CHI",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["CHI101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Chino IV
    {
        "codigo_curso": "CHI103",
        "nombre": "Chino IV",
        "departamento": "CHI",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["CHI102"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Chino V
    {
        "codigo_curso": "CHI104",
        "nombre": "Chino V",
        "departamento": "CHI",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["CHI103"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Chino VI
    {
        "codigo_curso": "CHI105",
        "nombre": "Chino VI",
        "departamento": "CHI",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["CHI104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Japones I
    {
        "codigo_curso": "JAP100",
        "nombre": "Japones I",
        "departamento": "JAP",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Japones II
    {
        "codigo_curso": "JAP101",
        "nombre": "Japones II",
        "departamento": "JAP",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["JAP100"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Japones III
    {
        "codigo_curso": "JAP102",
        "nombre": "Japones III",
        "departamento": "JAP",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["JAP101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Japones IV
    {
        "codigo_curso": "JAP103",
        "nombre": "Japones IV",
        "departamento": "JAP",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["JAP102"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Japones V
    {
        "codigo_curso": "JAP104",
        "nombre": "Japones V",
        "departamento": "JAP",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["JAP103"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Japones VI
    {
        "codigo_curso": "JAP105",
        "nombre": "Japones VI",
        "departamento": "JAP",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["JAP104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Alemán I
    {
        "codigo_curso": "GER100",
        "nombre": "Alemán I",
        "departamento": "GER",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Alemán II
    {
        "codigo_curso": "GER101",
        "nombre": "Alemán II",
        "departamento": "GER",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["GER100"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Alemán III
    {
        "codigo_curso": "GER102",
        "nombre": "Alemán III",
        "departamento": "GER",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["GER101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Alemán IV
    {
        "codigo_curso": "GER103",
        "nombre": "Alemán IV",
        "departamento": "GER",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["GER102"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Alemán V
    {
        "codigo_curso": "GER104",
        "nombre": "Alemán V",
        "departamento": "GER",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["GER103"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Alemán VI
    {
        "codigo_curso": "GER105",
        "nombre": "Alemán VI",
        "departamento": "GER",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["GER104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Introducción a la Enseñanza de la Matemáticas
    {
        "codigo_curso": "PEM100",
        "nombre": "Introducción a la Enseñanza de la Matemáticas",
        "departamento": "PEM",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Aprendizaje de las Ciencias
    {
        "codigo_curso": "PEM101",
        "nombre": "Aprendizaje de las Ciencias",
        "departamento": "PEM",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Teoría del Aprendizaje
    {
        "codigo_curso": "PEM102",
        "nombre": "Teoría del Aprendizaje",
        "departamento": "PEM",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Liderazgo Educativo
    {
        "codigo_curso": "PEM103",
        "nombre": "Liderazgo Educativo",
        "departamento": "PEM",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Didáctica de la Matemática
    {
        "codigo_curso": "PEM104",
        "nombre": "Didáctica de la Matemática",
        "departamento": "PEM",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Didáctica de la Geometría
    {
        "codigo_curso": "PEM105",
        "nombre": "Didáctica de la Geometría",
        "departamento": "PEM",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["PEM104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Didáctica del Algebra
    {
        "codigo_curso": "PEM106",
        "nombre": "Didáctica del Algebra",
        "departamento": "PEM",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["PEM104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Didáctica de la Estadística y las Probabilidades
    {
        "codigo_curso": "PEM107",
        "nombre": "Didáctica de la Estadística y las Probabilidades",
        "departamento": "PEM",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["PEM104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Literatura Universal: Letras Clásicas y Medievales
    {
        "codigo_curso": "PEL100",
        "nombre": "Literatura Universal: Letras Clásicas y Medievales",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller de Competencias Comunicativas I
    {
        "codigo_curso": "PEL101",
        "nombre": "Taller de Competencias Comunicativas I",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller de Competencias Comunicativas II
    {
        "codigo_curso": "PEL102",
        "nombre": "Taller de Competencias Comunicativas II",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["PEL101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Historia de la Educación en Chile y Políticas Publicas
    {
        "codigo_curso": "PEL103",
        "nombre": "Historia de la Educación en Chile y Políticas Publicas",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Fonología y Morfología del Español
    {
        "codigo_curso": "PEL104",
        "nombre": "Fonología y Morfología del Español",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Literatura Española: Medioevo y Siglo de Oro
    {
        "codigo_curso": "PEL105",
        "nombre": "Literatura Española: Medioevo y Siglo de Oro",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Literatura Universal Moderna y Contemporánea
    {
        "codigo_curso": "PEL106",
        "nombre": "Literatura Universal Moderna y Contemporánea",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Literatura Española: Moderna y Contemporánea
    {
        "codigo_curso": "PEL107",
        "nombre": "Literatura Española: Moderna y Contemporánea",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Psicología del Desarrollo Humano
    {
        "codigo_curso": "PEL108",
        "nombre": "Psicología del Desarrollo Humano",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Gramática Española I
    {
        "codigo_curso": "PEL109",
        "nombre": "Gramática Española I",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Gramática Española II
    {
        "codigo_curso": "PEL110",
        "nombre": "Gramática Española II",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["PEL109"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Evolución de los Estudios Literarios
    {
        "codigo_curso": "PEL111",
        "nombre": "Evolución de los Estudios Literarios",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Literatura Latinoamericana I
    {
        "codigo_curso": "PEL112",
        "nombre": "Literatura Latinoamericana I",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Literatura Latinoamericana II
    {
        "codigo_curso": "PEL113",
        "nombre": "Literatura Latinoamericana II",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["PEL112"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Literatura Latinoamericana III
    {
        "codigo_curso": "PEL114",
        "nombre": "Literatura Latinoamericana III",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["PEL113"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Literatura Infantil y Juvenil
    {
        "codigo_curso": "PEL115",
        "nombre": "Literatura Infantil y Juvenil",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Teorías del Aprendizaje y su Relación con el Desarrollo Humano
    {
        "codigo_curso": "PEL116",
        "nombre": "Teorías del Aprendizaje y su Relación con el Desarrollo Humano",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Didáctica de la Literatura
    {
        "codigo_curso": "PEL117",
        "nombre": "Didáctica de la Literatura",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["PEL115"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Semántica y Pragmática
    {
        "codigo_curso": "PEL118",
        "nombre": "Semántica y Pragmática",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Orientación Educacional
    {
        "codigo_curso": "PEL119",
        "nombre": "Orientación Educacional",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Historia de la Lengua Española
    {
        "codigo_curso": "PEL120",
        "nombre": "Historia de la Lengua Española",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Lingüística del Texto
    {
        "codigo_curso": "PEL121",
        "nombre": "Lingüística del Texto",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Didáctica de la Comprensión del Discurso
    {
        "codigo_curso": "PEL122",
        "nombre": "Didáctica de la Comprensión del Discurso",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["PEL121"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Diseño y Planificación Curricular para la Educación Media
    {
        "codigo_curso": "PEL123",
        "nombre": "Diseño y Planificación Curricular para la Educación Media",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Dialectología y Sociolingüística
    {
        "codigo_curso": "PEL124",
        "nombre": "Dialectología y Sociolingüística",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Literatura Chilena I
    {
        "codigo_curso": "PEL125",
        "nombre": "Literatura Chilena I",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Literatura Chilena II
    {
        "codigo_curso": "PEL126",
        "nombre": "Literatura Chilena II",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["PEL125"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Literatura Chilena III
    {
        "codigo_curso": "PEL127",
        "nombre": "Literatura Chilena III",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["PEL126"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Didáctica de la Producción del Discurso Escrito
    {
        "codigo_curso": "PEL128",
        "nombre": "Didáctica de la Producción del Discurso Escrito",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["PEL104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Desarrollo de la Expresión Teatral
    {
        "codigo_curso": "PEL129",
        "nombre": "Desarrollo de la Expresión Teatral",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Didáctica de la Producción del Discurso Oral
    {
        "codigo_curso": "PEL130",
        "nombre": "Didáctica de la Producción del Discurso Oral",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["PEL122"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Didáctica Multicultural
    {
        "codigo_curso": "PEL131",
        "nombre": "Didáctica Multicultural",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Español Académico para la Pedagogía
    {
        "codigo_curso": "PEL132",
        "nombre": "Español Académico para la Pedagogía",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Introducción al Comentario de Textos Liricos
    {
        "codigo_curso": "PEL133",
        "nombre": "Introducción al Comentario de Textos Liricos",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Introducción al Comentario de Textos Dramáticos-Teatrales
    {
        "codigo_curso": "PEL134",
        "nombre": "Introducción al Comentario de Textos Dramáticos-Teatrales",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Latín
    {
        "codigo_curso": "PEL135",
        "nombre": "Latín",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Literatura Hispanoamericana Contemporánea
    {
        "codigo_curso": "PEL136",
        "nombre": "Literatura Hispanoamericana Contemporánea",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Lingüística General
    {
        "codigo_curso": "PEL137",
        "nombre": "Lingüística General",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Lingüística Cultural
    {
        "codigo_curso": "PEL138",
        "nombre": "Lingüística Cultural",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Literatura Griega y Latina
    {
        "codigo_curso": "PEL139",
        "nombre": "Literatura Griega y Latina",
        "departamento": "PEL",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Bases Biológicas de la Actividad Física
    {
        "codigo_curso": "PEF100",
        "nombre": "Bases Biológicas de la Actividad Física",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Epistemología de la Educación Física
    {
        "codigo_curso": "PEF101",
        "nombre": "Epistemología de la Educación Física",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Expresión y Creatividad Corporal
    {
        "codigo_curso": "PEF102",
        "nombre": "Expresión y Creatividad Corporal",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Fundamentos de la Motricidad Humana
    {
        "codigo_curso": "PEF103",
        "nombre": "Fundamentos de la Motricidad Humana",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Evolución de la Educación Física
    {
        "codigo_curso": "PEF104",
        "nombre": "Evolución de la Educación Física",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Expresión Corporal
    {
        "codigo_curso": "PEF105",
        "nombre": "Expresión Corporal",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Anatomía Humana Funcional
    {
        "codigo_curso": "PEF106",
        "nombre": "Anatomía Humana Funcional",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Teoría y Práctica de la Motricidad Humana
    {
        "codigo_curso": "PEF107",
        "nombre": "Teoría y Práctica de la Motricidad Humana",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Aprendizaje de la Motricidad Humana
    {
        "codigo_curso": "PEF108",
        "nombre": "Aprendizaje de la Motricidad Humana",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Danza Tradicional Chilena
    {
        "codigo_curso": "PEF109",
        "nombre": "Danza Tradicional Chilena",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Gimnasia Rítmica
    {
        "codigo_curso": "PEF110",
        "nombre": "Gimnasia Rítmica",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Gimnasia Artística
    {
        "codigo_curso": "PEF111",
        "nombre": "Gimnasia Artística",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Atletismo
    {
        "codigo_curso": "PEF112",
        "nombre": "Atletismo",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Natación
    {
        "codigo_curso": "PEF113",
        "nombre": "Natación",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Futbol
    {
        "codigo_curso": "PEF114",
        "nombre": "Futbol",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Handbol
    {
        "codigo_curso": "PEF115",
        "nombre": "Handbol",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Voleibol
    {
        "codigo_curso": "PEF116",
        "nombre": "Voleibol",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Basquetbol
    {
        "codigo_curso": "PEF117",
        "nombre": "Basquetbol",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Tenis
    {
        "codigo_curso": "PEF118",
        "nombre": "Tenis",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Biomecánica del Movimiento Humano
    {
        "codigo_curso": "PEF119",
        "nombre": "Biomecánica del Movimiento Humano",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Fisiología General y Bioenergética de la actividad Física
    {
        "codigo_curso": "PEF120",
        "nombre": "Fisiología General y Bioenergética de la actividad Física",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Fisiología en la actividad Física
    {
        "codigo_curso": "PEF121",
        "nombre": "Fisiología en la actividad Física",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Desarrollo de las Capacidades Físicas
    {
        "codigo_curso": "PEF122",
        "nombre": "Desarrollo de las Capacidades Físicas",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Nutrición para la Actividad Física y la Salud
    {
        "codigo_curso": "PEF123",
        "nombre": "Nutrición para la Actividad Física y la Salud",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Motricidad en la infancia
    {
        "codigo_curso": "PEF124",
        "nombre": "Motricidad en la infancia",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Didáctica de la Educación Física
    {
        "codigo_curso": "PEF125",
        "nombre": "Didáctica de la Educación Física",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["PEF103"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Didáctica de la Gimnasia
    {
        "codigo_curso": "PEF126",
        "nombre": "Didáctica de la Gimnasia",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["PEF111"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Didáctica del Atletismo
    {
        "codigo_curso": "PEF127",
        "nombre": "Didáctica del Atletismo",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["PEF112"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Didáctica del Handbol
    {
        "codigo_curso": "PEF128",
        "nombre": "Didáctica del Handbol",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["PEF115"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Didáctica del basquetbol
    {
        "codigo_curso": "PEF129",
        "nombre": "Didáctica del basquetbol",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["PEF117"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Didáctica de la natación
    {
        "codigo_curso": "PEF130",
        "nombre": "Didáctica de la natación",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["PEF113"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Didáctica del Futbol
    {
        "codigo_curso": "PEF131",
        "nombre": "Didáctica del Futbol",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["PEF114"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Didáctica de la Gimnasia Rítmica
    {
        "codigo_curso": "PEF132",
        "nombre": "Didáctica de la Gimnasia Rítmica",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["PEF110"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Didáctica del Voleibol
    {
        "codigo_curso": "PEF133",
        "nombre": "Didáctica del Voleibol",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["PEF116"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Didáctica de las actividades motrices emergentes
    {
        "codigo_curso": "PEF134",
        "nombre": "Didáctica de las actividades motrices emergentes",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Pedagogía del deporte
    {
        "codigo_curso": "PEF135",
        "nombre": "Pedagogía del deporte",
        "departamento": "PEF",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": ["PEF125"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Fonética Inglesa I
    {
        "codigo_curso": "PIN100",
        "nombre": "Fonética Inglesa I",
        "departamento": "PIN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Fonética Inglesa II
    {
        "codigo_curso": "PIN101",
        "nombre": "Fonética Inglesa II",
        "departamento": "PIN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["PIN100"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Fonética Inglesa III
    {
        "codigo_curso": "PIN102",
        "nombre": "Fonética Inglesa III",
        "departamento": "PIN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["PIN101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller de Vocabulario
    {
        "codigo_curso": "PIN103",
        "nombre": "Taller de Vocabulario",
        "departamento": "PIN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Gramática Inglesa I
    {
        "codigo_curso": "PIN104",
        "nombre": "Gramática Inglesa I",
        "departamento": "PIN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Gramática Inglesa II
    {
        "codigo_curso": "PIN105",
        "nombre": "Gramática Inglesa II",
        "departamento": "PIN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["PIN104"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Escritura Académica
    {
        "codigo_curso": "PIN106",
        "nombre": "Escritura Académica",
        "departamento": "PIN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Análisis de la Gramática
    {
        "codigo_curso": "PIN107",
        "nombre": "Análisis de la Gramática",
        "departamento": "PIN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Morfosintaxis I
    {
        "codigo_curso": "PIN108",
        "nombre": "Morfosintaxis I",
        "departamento": "PIN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Morfosintaxis II
    {
        "codigo_curso": "PIN109",
        "nombre": "Morfosintaxis II",
        "departamento": "PIN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["PIN108"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Introducción a la Didáctica del Idioma Inglés
    {
        "codigo_curso": "PIN110",
        "nombre": "Introducción a la Didáctica del Idioma Inglés",
        "departamento": "PIN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Literatura Contemporánea en Lengua Inglesa
    {
        "codigo_curso": "PIN111",
        "nombre": "Literatura Contemporánea en Lengua Inglesa",
        "departamento": "PIN",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Didáctica del Idioma Inglés I
    {
        "codigo_curso": "PIN112",
        "nombre": "Didáctica del Idioma Inglés I",
        "departamento": "PIN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["PIN110"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Didáctica del Idioma Inglés II
    {
        "codigo_curso": "PIN113",
        "nombre": "Didáctica del Idioma Inglés II",
        "departamento": "PIN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["PIN112"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Didáctica del Idioma Inglés III
    {
        "codigo_curso": "PIN114",
        "nombre": "Didáctica del Idioma Inglés III",
        "departamento": "PIN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["PIN113"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Didáctica del Idioma Inglés IV
    {
        "codigo_curso": "PIN115",
        "nombre": "Didáctica del Idioma Inglés IV",
        "departamento": "PIN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["PIN114"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller de Pronunciación
    {
        "codigo_curso": "PIN116",
        "nombre": "Taller de Pronunciación",
        "departamento": "PIN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Sistema Fonémico de la Lengua Inglesa
    {
        "codigo_curso": "PIN117",
        "nombre": "Sistema Fonémico de la Lengua Inglesa",
        "departamento": "PIN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Entonación de la Lengua Inglesa
    {
        "codigo_curso": "PIN118",
        "nombre": "Entonación de la Lengua Inglesa",
        "departamento": "PIN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Orientación Educacional
    {
        "codigo_curso": "PIN119",
        "nombre": "Orientación Educacional",
        "departamento": "PIN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Lingüística Aplicada I
    {
        "codigo_curso": "PIN120",
        "nombre": "Lingüística Aplicada I",
        "departamento": "PIN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Lingüística Aplicada II
    {
        "codigo_curso": "PIN121",
        "nombre": "Lingüística Aplicada II",
        "departamento": "PIN",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["PIN120"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Gestión Escolar
    {
        "codigo_curso": "PED100",
        "nombre": "Gestión Escolar",
        "departamento": "PED",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller Pedagógico I
    {
        "codigo_curso": "PED101",
        "nombre": "Taller Pedagógico I",
        "departamento": "PED",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller Pedagógico II
    {
        "codigo_curso": "PED102",
        "nombre": "Taller Pedagógico II",
        "departamento": "PED",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["PED101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller Pedagógico III
    {
        "codigo_curso": "PED103",
        "nombre": "Taller Pedagógico III",
        "departamento": "PED",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["PED102"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Taller Pedagógico IV
    {
        "codigo_curso": "PED104",
        "nombre": "Taller Pedagógico IV",
        "departamento": "PED",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["PED103"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Psicología Educativa
    {
        "codigo_curso": "PED105",
        "nombre": "Psicología Educativa",
        "departamento": "PED",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Educación, Sociedad y Desarrollo Humano
    {
        "codigo_curso": "PED106",
        "nombre": "Educación, Sociedad y Desarrollo Humano",
        "departamento": "PED",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Identidad Profesional Docente
    {
        "codigo_curso": "PED107",
        "nombre": "Identidad Profesional Docente",
        "departamento": "PED",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Construcción del Ser Docente y rol Pedagogico
    {
        "codigo_curso": "PED108",
        "nombre": "Construcción del Ser Docente y rol Pedagogico",
        "departamento": "PED",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Evaluación de los Aprendizajes
    {
        "codigo_curso": "PED109",
        "nombre": "Evaluación de los Aprendizajes",
        "departamento": "PED",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Investigación Acción en la Escuela
    {
        "codigo_curso": "PED110",
        "nombre": "Investigación Acción en la Escuela",
        "departamento": "PED",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Teorías y Diseños Curriculares
    {
        "codigo_curso": "PED111",
        "nombre": "Teorías y Diseños Curriculares",
        "departamento": "PED",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["PED106"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Práctica Profesional Docente
    {
        "codigo_curso": "PED112",
        "nombre": "Práctica Profesional Docente",
        "departamento": "PED",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Metodología de la Investigación Educativa
    {
        "codigo_curso": "PED113",
        "nombre": "Metodología de la Investigación Educativa",
        "departamento": "PED",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Seminario de Titulación Docente
    {
        "codigo_curso": "PED114",
        "nombre": "Seminario de Titulación Docente",
        "departamento": "PED",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Proyecto de Título Docente
    {
        "codigo_curso": "PED115",
        "nombre": "Proyecto de Título Docente",
        "departamento": "PED",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["PED114"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Examen de Título Docente
    {
        "codigo_curso": "PED116",
        "nombre": "Examen de Título Docente",
        "departamento": "PED",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["PED114"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Investigación Educativa
    {
        "codigo_curso": "PED117",
        "nombre": "Investigación Educativa",
        "departamento": "PED",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["PED113"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Ética
    {
        "codigo_curso": "FIL100",
        "nombre": "Ética",
        "departamento": "FIL",
        "creditos": 30,
        "electivo": "si",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Práctica Profesional Artística
    {
        "codigo_curso": "CBA100",
        "nombre": "Práctica Profesional Artística",
        "departamento": "CBA",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Metodología de la Investigación Artística
    {
        "codigo_curso": "CBA101",
        "nombre": "Metodología de la Investigación Artística",
        "departamento": "CBA",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Investigación Artística
    {
        "codigo_curso": "CBA102",
        "nombre": "Investigación Artística",
        "departamento": "CBA",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["CBA101"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Seminario de Titulación Artístico
    {
        "codigo_curso": "CBA103",
        "nombre": "Seminario de Titulación Artístico",
        "departamento": "CBA",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": null
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Proyecto de Título Artístico
    {
        "codigo_curso": "CBA104",
        "nombre": "Proyecto de Título Artístico",
        "departamento": "CBA",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["CBA103"]
    },

    /*--------------------------------------------------------------------------------------------------*/
    // Examen de Título Artístico
    {
        "codigo_curso": "CBA105",
        "nombre": "Examen de Título Artístico",
        "departamento": "CBA",
        "creditos": 30,
        "electivo": "no",
        "pre_requisito": ["CBA103"]
    }
])

