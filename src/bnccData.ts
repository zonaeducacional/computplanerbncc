export type Axis = 'Pensamento Computacional' | 'Mundo Digital' | 'Cultura Digital';
export type Stage = 'Educação Infantil' | 'Ensino Fundamental I' | 'Ensino Fundamental II' | 'Ensino Médio';

export interface Habilidade {
    id: string;
    eixo: Axis;
    descricao: string;
    ano: string;
    etapa: Stage;
}

export const BNCC_SKILLS: Habilidade[] = [
    // EDUCAÇÃO INFANTIL (EI)
    { id: 'EI03CO01', etapa: 'Educação Infantil', ano: '4 a 5 anos', eixo: 'Pensamento Computacional', descricao: 'Reconhecer padrões de repetição (sons, desenhos, movimentos).' },
    { id: 'EI03CO02', etapa: 'Educação Infantil', ano: '4 a 5 anos', eixo: 'Pensamento Computacional', descricao: 'Expressar e experienciar algoritmos em atividades cotidianas (ex: escovar dentes).' },
    { id: 'EI03CO03', etapa: 'Educação Infantil', ano: '4 a 5 anos', eixo: 'Pensamento Computacional', descricao: 'Explorar a resolução de problemas por meio de passos sequenciais.' },
    { id: 'EI03CO04', etapa: 'Educação Infantil', ano: '4 a 5 anos', eixo: 'Mundo Digital', descricao: 'Identificar artefatos digitais e suas finalidades no cotidiano.' },
    { id: 'EI03CO05', etapa: 'Educação Infantil', ano: '4 a 5 anos', eixo: 'Mundo Digital', descricao: 'Reconhecer formas de interação com artefatos digitais.' },
    { id: 'EI03CO06', etapa: 'Educação Infantil', ano: '4 a 5 anos', eixo: 'Cultura Digital', descricao: 'Utilizar tecnologias de forma segura com orientação do professor.' },
    { id: 'EI03CO07', etapa: 'Educação Infantil', ano: '4 a 5 anos', eixo: 'Cultura Digital', descricao: 'Reconhecer que existem regras para o uso saudável de tecnologias.' },

    // ENSINO FUNDAMENTAL I (Anos Iniciais) - 1º ao 5º ano
    // 1º ANO
    { id: 'EF01CO01', etapa: 'Ensino Fundamental I', ano: '1º ano', eixo: 'Pensamento Computacional', descricao: 'Organizar objetos físicos ou digitais considerando semelhanças e diferenças (padrões).' },
    { id: 'EF01CO02', etapa: 'Ensino Fundamental I', ano: '1º ano', eixo: 'Pensamento Computacional', descricao: 'Identificar e seguir sequências de passos ou instruções simples.' },
    { id: 'EF01CO03', etapa: 'Ensino Fundamental I', ano: '1º ano', eixo: 'Pensamento Computacional', descricao: 'Reorganizar e criar sequências de passos (Algoritmos).' },
    { id: 'EF01CO04', etapa: 'Ensino Fundamental I', ano: '1º ano', eixo: 'Mundo Digital', descricao: 'Identificar componentes de entrada de um computador (teclado, mouse).' },
    { id: 'EF01CO05', etapa: 'Ensino Fundamental I', ano: '1º ano', eixo: 'Cultura Digital', descricao: 'Conhecer possibilidades de uso seguro das tecnologias.' },

    // 2º ANO
    { id: 'EF02CO01', etapa: 'Ensino Fundamental I', ano: '2º ano', eixo: 'Pensamento Computacional', descricao: 'Utilizar abstração para identificar características essenciais de objetos.' },
    { id: 'EF02CO02', etapa: 'Ensino Fundamental I', ano: '2º ano', eixo: 'Pensamento Computacional', descricao: 'Identificar erros em sequências de passos (Depuração).' },
    { id: 'EF02CO03', etapa: 'Ensino Fundamental I', ano: '2º ano', eixo: 'Pensamento Computacional', descricao: 'Criar algoritmos simples para atingir um objetivo.' },
    { id: 'EF02CO04', etapa: 'Ensino Fundamental I', ano: '2º ano', eixo: 'Mundo Digital', descricao: 'Identificar componentes de saída (monitor, impressora).' },
    { id: 'EF02CO05', etapa: 'Ensino Fundamental I', ano: '2º ano', eixo: 'Cultura Digital', descricao: 'Identificar papéis e responsabilidades no mundo digital.' },

    // 3º ANO
    { id: 'EF03CO01', etapa: 'Ensino Fundamental I', ano: '3º ano', eixo: 'Pensamento Computacional', descricao: 'Decompor um problema ou tarefa em partes menores.' },
    { id: 'EF03CO02', etapa: 'Ensino Fundamental I', ano: '3º ano', eixo: 'Pensamento Computacional', descricao: 'Usar algoritmos que incluam repetições simples.' },
    { id: 'EF03CO03', etapa: 'Ensino Fundamental I', ano: '3º ano', eixo: 'Pensamento Computacional', descricao: 'Coletar e organizar dados de forma simplificada.' },
    { id: 'EF03CO04', etapa: 'Ensino Fundamental I', ano: '3º ano', eixo: 'Mundo Digital', descricao: 'Compreender o armazenamento de informação em meio digital.' },
    { id: 'EF03CO05', etapa: 'Ensino Fundamental I', ano: '3º ano', eixo: 'Cultura Digital', descricao: 'Reconhecer a importância da privacidade dos dados.' },

    // 4º ANO
    { id: 'EF04CO01', etapa: 'Ensino Fundamental I', ano: '4º ano', eixo: 'Pensamento Computacional', descricao: 'Interpretar e criar representações visuais de algoritmos (fluxogramas simples).' },
    { id: 'EF04CO02', etapa: 'Ensino Fundamental I', ano: '4º ano', eixo: 'Pensamento Computacional', descricao: 'Utilizar algoritmos com estruturas de decisão simples (Se... Então).' },
    { id: 'EF04CO03', etapa: 'Ensino Fundamental I', ano: '4º ano', eixo: 'Pensamento Computacional', descricao: 'Criar algoritmos complexos de forma colaborativa.' },
    { id: 'EF04CO04', etapa: 'Ensino Fundamental I', ano: '4º ano', eixo: 'Mundo Digital', descricao: 'Reconhecer a diferença entre hardware e software.' },
    { id: 'EF04CO05', etapa: 'Ensino Fundamental I', ano: '4º ano', eixo: 'Cultura Digital', descricao: 'Analisar criticamente fontes de informação na internet.' },

    // 5º ANO
    { id: 'EF05CO01', etapa: 'Ensino Fundamental I', ano: '5º ano', eixo: 'Pensamento Computacional', descricao: 'Aplicar lógica em algoritmos para resolver problemas matemáticos.' },
    { id: 'EF05CO02', etapa: 'Ensino Fundamental I', ano: '5º ano', eixo: 'Pensamento Computacional', descricao: 'Utilizar variáveis simples em processos de automação.' },
    { id: 'EF05CO03', etapa: 'Ensino Fundamental I', ano: '5º ano', eixo: 'Mundo Digital', descricao: 'Entender como os computadores se comunicam em rede.' },
    { id: 'EF05CO04', etapa: 'Ensino Fundamental I', ano: '5º ano', eixo: 'Cultura Digital', descricao: 'Analisar impactos ambientais e sociais do lixo eletrônico.' },

    // ENSINO FUNDAMENTAL II (Anos Finais) - 6º ao 9º ano
    // 6º ANO
    { id: 'EF06CO01', etapa: 'Ensino Fundamental II', ano: '6º ano', eixo: 'Pensamento Computacional', descricao: 'Implementar algoritmos usando linguagens de programação visual (blocos).' },
    { id: 'EF06CO02', etapa: 'Ensino Fundamental II', ano: '6º ano', eixo: 'Pensamento Computacional', descricao: 'Usar estruturas de repetição e decisão de forma aninhada.' },
    { id: 'EF06CO03', etapa: 'Ensino Fundamental II', ano: '6º ano', eixo: 'Mundo Digital', descricao: 'Compreender a infraestrutura básica e os protocolos da Internet.' },
    { id: 'EF06CO04', etapa: 'Ensino Fundamental II', ano: '6º ano', eixo: 'Cultura Digital', descricao: 'Avaliar o impacto da cultura maker e do compartilhamento.' },

    // 7º ANO
    { id: 'EF07CO01', etapa: 'Ensino Fundamental II', ano: '7º ano', eixo: 'Pensamento Computacional', descricao: 'Criar algoritmos para buscar e ordenar coleções de dados.' },
    { id: 'EF07CO02', etapa: 'Ensino Fundamental II', ano: '7º ano', eixo: 'Pensamento Computacional', descricao: 'Desenvolver funções e procedimentos para modularizar código.' },
    { id: 'EF07CO03', etapa: 'Ensino Fundamental II', ano: '7º ano', eixo: 'Mundo Digital', descricao: 'Explorar conceitos de computação em nuvem.' },
    { id: 'EF07CO04', etapa: 'Ensino Fundamental II', ano: '7º ano', eixo: 'Cultura Digital', descricao: 'Analisar questões de acessibilidade e design universal.' },

    // 8º ANO
    { id: 'EF08CO01', etapa: 'Ensino Fundamental II', ano: '8º ano', eixo: 'Pensamento Computacional', descricao: 'Analisar e comparar a eficiência de diferentes algoritmos.' },
    { id: 'EF08CO02', etapa: 'Ensino Fundamental II', ano: '8º ano', eixo: 'Pensamento Computacional', descricao: 'Implementar simulações para testar modelos de sistemas reais.' },
    { id: 'EF08CO03', etapa: 'Ensino Fundamental II', ano: '8º ano', eixo: 'Mundo Digital', descricao: 'Entender a arquitetura Von Neumann simplificada.' },
    { id: 'EF08CO04', etapa: 'Ensino Fundamental II', ano: '8º ano', eixo: 'Cultura Digital', descricao: 'Discutir ética no uso de Big Data e algoritmos preditivos.' },

    // 9º ANO
    { id: 'EF09CO01', etapa: 'Ensino Fundamental II', ano: '9º ano', eixo: 'Pensamento Computacional', descricao: 'Conhecer fundamentos e aplicações de Inteligência Artificial.' },
    { id: 'EF09CO02', etapa: 'Ensino Fundamental II', ano: '9º ano', eixo: 'Pensamento Computacional', descricao: 'Projetar sistemas computacionais para resolver problemas comunitários.' },
    { id: 'EF09CO03', etapa: 'Ensino Fundamental II', ano: '9º ano', eixo: 'Mundo Digital', descricao: 'Compreender segurança cibernética e criptografia básica.' },
    { id: 'EF09CO04', etapa: 'Ensino Fundamental II', ano: '9º ano', eixo: 'Cultura Digital', descricao: 'Analisar legislações como a LGPD no contexto cidadão.' },

    // ENSINO MÉDIO (EM) - 1º ao 3º ano
    { id: 'EM13CO01', etapa: 'Ensino Médio', ano: '1º ao 3º ano', eixo: 'Pensamento Computacional', descricao: 'Dominar paradigmas de programação (OO, Funcional) para projetos complexos.' },
    { id: 'EM13CO02', etapa: 'Ensino Médio', ano: '1º ao 3º ano', eixo: 'Pensamento Computacional', descricao: 'Criar modelos computacionais avançados para previsão e análise científica.' },
    { id: 'EM13CO03', etapa: 'Ensino Médio', ano: '1º ao 3º ano', eixo: 'Pensamento Computacional', descricao: 'Desenvolver Engenharia de Software focada em usabilidade (UX).' },
    { id: 'EM13CO04', etapa: 'Ensino Médio', ano: '1º ao 3º ano', eixo: 'Pensamento Computacional', descricao: 'Utilizar Ciência de Dados para extrair conhecimento de grandes volumes.' },
    { id: 'EM13CO05', etapa: 'Ensino Médio', ano: '1º ao 3º ano', eixo: 'Mundo Digital', descricao: 'Compreender sistemas distribuídos, escalabilidade e redes de alta performance.' },
    { id: 'EM13CO06', etapa: 'Ensino Médio', ano: '1º ao 3º ano', eixo: 'Mundo Digital', descricao: 'Entender hardware avançado, IoT e sistemas embarcados.' },
    { id: 'EM13CO07', etapa: 'Ensino Médio', ano: '1º ao 3º ano', eixo: 'Cultura Digital', descricao: 'Atuar de forma ética em ambientes digitais complexos (IA, Automação).' },
    { id: 'EM13CO08', etapa: 'Ensino Médio', ano: '1º ao 3º ano', eixo: 'Cultura Digital', descricao: 'Analisar impactos socioeconômicos da Transformação Digital.' },
    { id: 'EM13CO09', etapa: 'Ensino Médio', ano: '1º ao 3º ano', eixo: 'Cultura Digital', descricao: 'Propor inovações tecnológicas sustentáveis e inclusivas.' },
];

export const PLAN_TYPES = ['Plano de Aula', 'Plano de Unidade', 'Plano de Curso'];

export const STAGES: Stage[] = [
    'Educação Infantil',
    'Ensino Fundamental I',
    'Ensino Fundamental II',
    'Ensino Médio'
];

export const YEARS_BY_STAGE: Record<Stage, string[]> = {
    'Educação Infantil': ['4 a 5 anos'],
    'Ensino Fundamental I': ['1º ano', '2º ano', '3º ano', '4º ano', '5º ano'],
    'Ensino Fundamental II': ['6º ano', '7º ano', '8º ano', '9º ano'],
    'Ensino Médio': ['1º ao 3º ano']
};
