import { Router, Request, Response } from 'express';
import { AssessmentService } from '../services/AssessmentService';
import { ApiResponse, AssessmentAnswer } from '../types';

const router = Router();
const assessmentService = new AssessmentService();

/**
 * GET /api/assessments
 * Retorna todos os tipos de avaliação disponíveis
 */
router.get('/', (req: Request, res: Response) => {
  try {
    const assessments = assessmentService.getAvailableAssessments();

    const response: ApiResponse<typeof assessments> = {
      success: true,
      data: assessments
    };

    res.json(response);
  } catch (error) {
    console.error('Erro ao buscar avaliações:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Erro interno do servidor'
    };
    res.status(500).json(response);
  }
});

/**
 * GET /api/assessments/:type
 * Retorna um questionário específico
 */
router.get('/:type', (req: Request, res: Response) => {
  try {
    const type = req.params.type as 'tea' | 'superdotacao' | 'tdah';
    
    if (!['tea', 'superdotacao', 'tdah'].includes(type)) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Tipo de avaliação inválido'
      };
      return res.status(400).json(response);
    }

    const assessment = assessmentService.getAssessment(type);

    const response: ApiResponse<typeof assessment> = {
      success: true,
      data: assessment
    };

    res.json(response);
  } catch (error) {
    console.error('Erro ao buscar avaliação:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Erro interno do servidor'
    };
    res.status(500).json(response);
  }
});

/**
 * POST /api/assessments/:type/submit
 * Submete respostas de um questionário e retorna o resultado
 */
router.post('/:type/submit', (req: Request, res: Response) => {
  try {
    const type = req.params.type as 'tea' | 'superdotacao' | 'tdah';
    
    if (!['tea', 'superdotacao', 'tdah'].includes(type)) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Tipo de avaliação inválido'
      };
      return res.status(400).json(response);
    }

    const answers: AssessmentAnswer[] = req.body.answers;

    if (!answers || !Array.isArray(answers)) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Respostas inválidas ou ausentes'
      };
      return res.status(400).json(response);
    }

    // Validar respostas
    const isValid = assessmentService.validateAnswers(type, answers);
    
    if (!isValid) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Respostas inválidas ou incompletas'
      };
      return res.status(400).json(response);
    }

    // Calcular resultado
    const result = assessmentService.calculateResult(type, answers);

    const response: ApiResponse<typeof result> = {
      success: true,
      data: result,
      message: 'Avaliação processada com sucesso'
    };

    res.json(response);
  } catch (error) {
    console.error('Erro ao processar avaliação:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Erro interno do servidor'
    };
    res.status(500).json(response);
  }
});

/**
 * POST /api/assessments/:type/validate
 * Valida respostas de um questionário sem calcular resultado
 */
router.post('/:type/validate', (req: Request, res: Response) => {
  try {
    const type = req.params.type as 'tea' | 'superdotacao' | 'tdah';
    
    if (!['tea', 'superdotacao', 'tdah'].includes(type)) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Tipo de avaliação inválido'
      };
      return res.status(400).json(response);
    }

    const answers: AssessmentAnswer[] = req.body.answers;

    if (!answers || !Array.isArray(answers)) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Respostas inválidas ou ausentes'
      };
      return res.status(400).json(response);
    }

    const isValid = assessmentService.validateAnswers(type, answers);

    const response: ApiResponse<{ valid: boolean }> = {
      success: true,
      data: { valid: isValid },
      message: isValid ? 'Respostas válidas' : 'Respostas inválidas ou incompletas'
    };

    res.json(response);
  } catch (error) {
    console.error('Erro ao validar respostas:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Erro interno do servidor'
    };
    res.status(500).json(response);
  }
});

export default router;
