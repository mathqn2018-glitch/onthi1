import { GoogleGenAI } from '@google/genai';
import { Question, ErrorAnalysis, QuizAnalysisReport } from '../types';

/**
 * Analyze quiz errors using AI
 */
export const analyzeQuizErrors = async (
    apiKey: string,
    topic: string,
    questions: Question[],
    userAnswers: Record<number, string>
): Promise<QuizAnalysisReport> => {
    const ai = new GoogleGenAI({ apiKey });

    // Build error list
    const errors: ErrorAnalysis[] = questions.map(q => {
        const userAnswer = userAnswers[q.id] || '';
        const isCorrect = userAnswer.toLowerCase().trim() === (q.correctAnswer || '').toLowerCase().trim();

        return {
            questionId: q.id,
            questionContent: q.content,
            questionType: q.type,
            correctAnswer: q.correctAnswer || '',
            userAnswer,
            isCorrect,
            errorCategory: !userAnswer ? 'blank' : undefined
        };
    }).filter(e => !e.isCorrect);

    if (errors.length === 0) {
        // Perfect score - no errors to analyze
        const correctCount = questions.length;
        return {
            id: Date.now().toString(),
            quizDate: new Date().toISOString(),
            topic,
            totalQuestions: questions.length,
            correctCount,
            score: 100,
            errors: [],
            weakTopics: [],
            strengths: ['Làm bài xuất sắc!', 'Nắm vững tất cả kiến thức'],
            overallFeedback: 'Chúc mừng! Bạn đã trả lời đúng tất cả các câu hỏi. Hãy tiếp tục duy trì phong độ này!',
            studyRecommendations: ['Tiếp tục luyện tập với các chủ đề nâng cao hơn', 'Thử thách bản thân với độ khó cao hơn']
        };
    }

    // AI analysis prompt
    const prompt = `
Bạn là chuyên gia giáo dục toán học. Phân tích chi tiết các lỗi sai của học sinh.

**Chủ đề:** ${topic}
**Tổng số câu:** ${questions.length}
**Số câu sai:** ${errors.length}

**CÁC CÂU SAI:**
${errors.map((e, i) => `
${i + 1}. ${e.questionContent}
   - Đáp án đúng: ${e.correctAnswer}
   - Học sinh trả lời: ${e.userAnswer || '(Bỏ trống)'}
`).join('\n')}

**YÊU CẦU PHÂN TÍCH:**
1. Phân loại lỗi cho mỗi câu:
   - "concept": Hiểu sai khái niệm
   - "calculation": Tính toán sai
   - "careless": Sơ suất
   - "blank": Bỏ trống

2. Giải thích chi tiết lỗi sai của từng câu (ngắn gọn, 1-2 câu)
3. Đưa ra gợi ý cải thiện cụ thể cho từng câu
4. Xác định các chủ đề yếu cần ôn lại (tối đa 3 chủ đề)
5. Nhận xét tổng quan (2-3 câu)
6. Khuyến nghị học tập (3-4 gợi ý cụ thể)

Trả về JSON với cấu trúc:
{
  "errors": [
    {
      "questionId": number,
      "errorCategory": "concept" | "calculation" | "careless" | "blank",
      "aiExplanation": string,
      "suggestion": string
    }
  ],
  "weakTopics": string[],
  "strengths": string[],
  "overallFeedback": string,
  "studyRecommendations": string[]
}
`;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.0-flash-exp',
            contents: prompt,
            config: {
                responseMimeType: 'application/json'
            }
        });

        const analysis = JSON.parse(response.text || '{}');

        // Merge AI analysis with errors
        const enrichedErrors = errors.map(e => {
            const aiError = analysis.errors?.find((ae: any) => ae.questionId === e.questionId);
            return {
                ...e,
                errorCategory: aiError?.errorCategory || e.errorCategory,
                aiExplanation: aiError?.aiExplanation,
                suggestion: aiError?.suggestion
            };
        });

        const correctCount = questions.length - errors.length;
        const score = Math.round((correctCount / questions.length) * 100);

        return {
            id: Date.now().toString(),
            quizDate: new Date().toISOString(),
            topic,
            totalQuestions: questions.length,
            correctCount,
            score,
            errors: enrichedErrors,
            weakTopics: analysis.weakTopics || [],
            strengths: analysis.strengths || [],
            overallFeedback: analysis.overallFeedback || '',
            studyRecommendations: analysis.studyRecommendations || []
        };
    } catch (error) {
        console.error('Error analyzing quiz:', error);
        throw new Error('Không thể phân tích bài làm. Vui lòng thử lại.');
    }
};
