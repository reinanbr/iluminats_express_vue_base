import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Assessment, AssessmentResult, AssessmentAnswer } from '@/types'
import { apiClient } from '@/services/api'

export const useAssessmentsStore = defineStore('assessments', () => {
  // State
  const availableAssessments = ref<Array<{ type: string; title: string; description: string }>>([])
  const currentAssessment = ref<Assessment | null>(null)
  const currentAnswers = ref<AssessmentAnswer[]>([])
  const currentResult = ref<AssessmentResult | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  const currentStep = ref(0)

  // Getters
  const isLoading = computed(() => loading.value)
  const hasError = computed(() => !!error.value)
  const isAssessmentStarted = computed(() => !!currentAssessment.value)
  const isAssessmentCompleted = computed(() => !!currentResult.value)
  const currentQuestion = computed(() => {
    if (!currentAssessment.value || !currentAssessment.value.questions) return null
    return currentAssessment.value.questions[currentStep.value] || null
  })
  const totalQuestions = computed(() => currentAssessment.value?.questions?.length || 0)
  const progress = computed(() => {
    if (totalQuestions.value === 0) return 0
    return Math.round((currentStep.value / totalQuestions.value) * 100)
  })
  const canProceed = computed(() => {
    const currentQuestionId = currentQuestion.value?.id
    if (!currentQuestionId) return false
    return currentAnswers.value.some(answer => answer.questionId === currentQuestionId)
  })

  // Actions
  async function fetchAvailableAssessments() {
    try {
      loading.value = true
      error.value = null
      
      availableAssessments.value = await apiClient.getAvailableAssessments()
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Erro ao carregar avaliações'
      console.error('Error fetching assessments:', err)
    } finally {
      loading.value = false
    }
  }

  async function startAssessment(type: 'tea' | 'superdotacao' | 'tdah') {
    try {
      loading.value = true
      error.value = null
      
      currentAssessment.value = await apiClient.getAssessment(type)
      currentAnswers.value = []
      currentResult.value = null
      currentStep.value = 0
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Erro ao iniciar avaliação'
      console.error('Error starting assessment:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  function saveAnswer(questionId: number, answer: number | string) {
    // Remove previous answer for this question if exists
    currentAnswers.value = currentAnswers.value.filter(a => a.questionId !== questionId)
    
    // Add new answer
    currentAnswers.value.push({ questionId, answer })
  }

  function getAnswerForQuestion(questionId: number): AssessmentAnswer | undefined {
    return currentAnswers.value.find(answer => answer.questionId === questionId)
  }

  function nextQuestion() {
    if (currentStep.value < totalQuestions.value - 1) {
      currentStep.value++
    }
  }

  function previousQuestion() {
    if (currentStep.value > 0) {
      currentStep.value--
    }
  }

  function goToQuestion(step: number) {
    if (step >= 0 && step < totalQuestions.value) {
      currentStep.value = step
    }
  }

  async function submitAssessment() {
    if (!currentAssessment.value || currentAnswers.value.length !== totalQuestions.value) {
      throw new Error('Avaliação incompleta')
    }

    try {
      loading.value = true
      error.value = null
      
      currentResult.value = await apiClient.submitAssessment(
        currentAssessment.value.type,
        currentAnswers.value
      )
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Erro ao processar avaliação'
      console.error('Error submitting assessment:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  async function validateAnswers() {
    if (!currentAssessment.value) return false

    try {
      const result = await apiClient.validateAssessmentAnswers(
        currentAssessment.value.type,
        currentAnswers.value
      )
      return result.valid
    } catch (err) {
      console.error('Error validating answers:', err)
      return false
    }
  }

  function resetAssessment() {
    currentAssessment.value = null
    currentAnswers.value = []
    currentResult.value = null
    currentStep.value = 0
    error.value = null
  }

  function clearError() {
    error.value = null
  }

  // Initialize
  function $reset() {
    availableAssessments.value = []
    currentAssessment.value = null
    currentAnswers.value = []
    currentResult.value = null
    loading.value = false
    error.value = null
    currentStep.value = 0
  }

  return {
    // State
    availableAssessments,
    currentAssessment,
    currentAnswers,
    currentResult,
    loading,
    error,
    currentStep,
    
    // Getters
    isLoading,
    hasError,
    isAssessmentStarted,
    isAssessmentCompleted,
    currentQuestion,
    totalQuestions,
    progress,
    canProceed,
    
    // Actions
    fetchAvailableAssessments,
    startAssessment,
    saveAnswer,
    getAnswerForQuestion,
    nextQuestion,
    previousQuestion,
    goToQuestion,
    submitAssessment,
    validateAnswers,
    resetAssessment,
    clearError,
    $reset
  }
})
