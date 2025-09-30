import { Assessment, AssessmentResult, AssessmentAnswer, ScoringRule } from '../types';

export class AssessmentService {
  /**
   * Questionário de Traços de Autismo (TEA) - Simplificado
   */
  private teaAssessment: Assessment = {
    id: 'tea-questionnaire',
    title: 'Avaliação de Traços do Espectro Autista',
    type: 'tea',
    description: 'Este questionário identifica características comuns do espectro autista. Não é um diagnóstico médico.',
    disclaimer: 'Esta avaliação NÃO substitui uma consulta médica profissional. Os resultados são apenas indicativos.',
    questions: [
      {
        id: 1,
        text: 'Tenho dificuldade em entender as expressões faciais das pessoas',
        type: 'likert',
        category: 'comunicacao_social'
      },
      {
        id: 2,
        text: 'Prefiro rotinas e me sinto desconfortável com mudanças inesperadas',
        type: 'likert',
        category: 'comportamento_repetitivo'
      },
      {
        id: 3,
        text: 'Tenho interesses muito específicos e intensos',
        type: 'likert',
        category: 'comportamento_repetitivo'
      },
      {
        id: 4,
        text: 'Sinto-me sobrecarregado por ruídos, luzes ou texturas',
        type: 'likert',
        category: 'sensorialidade'
      },
      {
        id: 5,
        text: 'Prefiro atividades sozinho do que em grupo',
        type: 'likert',
        category: 'comunicacao_social'
      },
      {
        id: 6,
        text: 'Tenho dificuldade para iniciar conversas',
        type: 'likert',
        category: 'comunicacao_social'
      },
      {
        id: 7,
        text: 'Noto detalhes que outras pessoas não percebem',
        type: 'likert',
        category: 'atencao_detalhes'
      },
      {
        id: 8,
        text: 'Sigo padrões específicos ao fazer atividades do dia a dia',
        type: 'likert',
        category: 'comportamento_repetitivo'
      }
    ],
    scoringRules: [
      {
        category: 'baixo',
        minScore: 0,
        maxScore: 16,
        interpretation: 'Poucos traços do espectro autista identificados',
        recommendations: ['Continue observando seus padrões de comportamento', 'Busque autoconhecimento']
      },
      {
        category: 'moderado',
        minScore: 17,
        maxScore: 24,
        interpretation: 'Alguns traços do espectro autista identificados',
        recommendations: ['Considere buscar orientação profissional', 'Explore recursos sobre neurodiversidade']
      },
      {
        category: 'alto',
        minScore: 25,
        maxScore: 32,
        interpretation: 'Vários traços do espectro autista identificados',
        recommendations: ['Recomendamos avaliação profissional', 'Conecte-se com comunidades de apoio']
      }
    ]
  };

  /**
   * Questionário de Superdotação/Altas Habilidades
   */
  private superdotacaoAssessment: Assessment = {
    id: 'superdotacao-questionnaire',
    title: 'Avaliação de Altas Habilidades/Superdotação',
    type: 'superdotacao',
    description: 'Este questionário identifica características de altas habilidades e superdotação.',
    disclaimer: 'Esta avaliação NÃO substitui uma avaliação psicológica completa.',
    questions: [
      {
        id: 1,
        text: 'Aprendo novos conceitos rapidamente',
        type: 'likert',
        category: 'aprendizagem'
      },
      {
        id: 2,
        text: 'Tenho curiosidade intensa sobre diversos assuntos',
        type: 'likert',
        category: 'curiosidade'
      },
      {
        id: 3,
        text: 'Prefiro atividades desafiadoras e complexas',
        type: 'likert',
        category: 'desafio'
      },
      {
        id: 4,
        text: 'Tenho boa memória para detalhes',
        type: 'likert',
        category: 'memoria'
      },
      {
        id: 5,
        text: 'Questiono autoridades e regras frequentemente',
        type: 'likert',
        category: 'questionamento'
      },
      {
        id: 6,
        text: 'Sou perfeccionista em atividades que me interessam',
        type: 'likert',
        category: 'perfeccionismo'
      },
      {
        id: 7,
        text: 'Tenho senso de humor diferenciado',
        type: 'likert',
        category: 'criatividade'
      },
      {
        id: 8,
        text: 'Me sinto diferente dos meus pares',
        type: 'likert',
        category: 'social'
      }
    ],
    scoringRules: [
      {
        category: 'baixo',
        minScore: 0,
        maxScore: 16,
        interpretation: 'Poucas características de altas habilidades identificadas',
        recommendations: ['Continue desenvolvendo seus talentos', 'Explore diferentes áreas de interesse']
      },
      {
        category: 'moderado',
        minScore: 17,
        maxScore: 24,
        interpretation: 'Algumas características de altas habilidades identificadas',
        recommendations: ['Busque atividades desafiadoras', 'Considere orientação educacional especializada']
      },
      {
        category: 'alto',
        minScore: 25,
        maxScore: 32,
        interpretation: 'Várias características de altas habilidades identificadas',
        recommendations: ['Procure avaliação psicológica especializada', 'Conecte-se com grupos de pessoas com altas habilidades']
      }
    ]
  };

  /**
   * Questionário de TDAH
   */
  private tdahAssessment: Assessment = {
    id: 'tdah-questionnaire',
    title: 'Avaliação de Traços de TDAH',
    type: 'tdah',
    description: 'Este questionário identifica características comuns do TDAH em adultos.',
    disclaimer: 'Esta avaliação NÃO substitui um diagnóstico médico profissional.',
    questions: [
      {
        id: 1,
        text: 'Tenho dificuldade para manter atenção em tarefas longas',
        type: 'likert',
        category: 'atencao'
      },
      {
        id: 2,
        text: 'Frequentemente esqueço compromissos ou tarefas importantes',
        type: 'likert',
        category: 'memoria'
      },
      {
        id: 3,
        text: 'Tenho dificuldade para ficar parado por muito tempo',
        type: 'likert',
        category: 'hiperatividade'
      },
      {
        id: 4,
        text: 'Ajo impulsivamente sem pensar nas consequências',
        type: 'likert',
        category: 'impulsividade'
      },
      {
        id: 5,
        text: 'Procrastino tarefas importantes',
        type: 'likert',
        category: 'funcoes_executivas'
      },
      {
        id: 6,
        text: 'Tenho dificuldade para me organizar',
        type: 'likert',
        category: 'organizacao'
      },
      {
        id: 7,
        text: 'Interrompo outras pessoas durante conversas',
        type: 'likert',
        category: 'impulsividade'
      },
      {
        id: 8,
        text: 'Perco objetos importantes frequentemente',
        type: 'likert',
        category: 'atencao'
      }
    ],
    scoringRules: [
      {
        category: 'baixo',
        minScore: 0,
        maxScore: 16,
        interpretation: 'Poucos sintomas de TDAH identificados',
        recommendations: ['Continue monitorando seus padrões de atenção', 'Pratique técnicas de organização']
      },
      {
        category: 'moderado',
        minScore: 17,
        maxScore: 24,
        interpretation: 'Alguns sintomas de TDAH identificados',
        recommendations: ['Considere buscar orientação médica', 'Explore estratégias de gerenciamento de atenção']
      },
      {
        category: 'alto',
        minScore: 25,
        maxScore: 32,
        interpretation: 'Vários sintomas de TDAH identificados',
        recommendations: ['Recomendamos avaliação médica especializada', 'Busque apoio profissional']
      }
    ]
  };

  /**
   * Obtém um questionário específico
   */
  public getAssessment(type: 'tea' | 'superdotacao' | 'tdah'): Assessment {
    switch (type) {
      case 'tea':
        return this.teaAssessment;
      case 'superdotacao':
        return this.superdotacaoAssessment;
      case 'tdah':
        return this.tdahAssessment;
      default:
        throw new Error('Tipo de avaliação não encontrado');
    }
  }

  /**
   * Calcula o resultado de uma avaliação
   */
  public calculateResult(type: 'tea' | 'superdotacao' | 'tdah', answers: AssessmentAnswer[]): AssessmentResult {
    const assessment = this.getAssessment(type);
    
    // Calcular pontuação (escala Likert 1-4)
    const totalScore = answers.reduce((sum, answer) => {
      return sum + (typeof answer.answer === 'number' ? answer.answer : 0);
    }, 0);

    // Encontrar a categoria de pontuação apropriada
    const scoringRule = assessment.scoringRules.find(rule => 
      totalScore >= rule.minScore && totalScore <= rule.maxScore
    );

    if (!scoringRule) {
      throw new Error('Não foi possível determinar o resultado');
    }

    return {
      id: this.generateResultId(),
      type,
      score: totalScore,
      interpretation: scoringRule.interpretation,
      recommendations: scoringRule.recommendations,
      completedAt: new Date().toISOString(),
      answers
    };
  }

  /**
   * Lista todos os tipos de avaliação disponíveis
   */
  public getAvailableAssessments() {
    return [
      {
        type: 'tea',
        title: this.teaAssessment.title,
        description: this.teaAssessment.description
      },
      {
        type: 'superdotacao',
        title: this.superdotacaoAssessment.title,
        description: this.superdotacaoAssessment.description
      },
      {
        type: 'tdah',
        title: this.tdahAssessment.title,
        description: this.tdahAssessment.description
      }
    ];
  }

  /**
   * Gera um ID único para o resultado
   */
  private generateResultId(): string {
    return `result_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Valida as respostas de um questionário
   */
  public validateAnswers(type: 'tea' | 'superdotacao' | 'tdah', answers: AssessmentAnswer[]): boolean {
    const assessment = this.getAssessment(type);
    
    // Verificar se todas as perguntas foram respondidas
    if (answers.length !== assessment.questions.length) {
      return false;
    }

    // Verificar se todas as respostas são válidas
    for (const answer of answers) {
      const question = assessment.questions.find(q => q.id === answer.questionId);
      if (!question) {
        return false;
      }

      if (question.type === 'likert') {
        const score = typeof answer.answer === 'number' ? answer.answer : 0;
        if (score < 1 || score > 4) {
          return false;
        }
      }
    }

    return true;
  }
}
