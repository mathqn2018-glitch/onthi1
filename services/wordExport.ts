import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } from 'docx';
import { saveAs } from 'file-saver';
import { Question, QuizConfig } from '../types';

/**
 * Export quiz to Word document
 */
export const exportQuizToWord = async (
    topic: string,
    questions: Question[],
    config: QuizConfig,
    includeAnswers: boolean = false
): Promise<void> => {
    const doc = new Document({
        sections: [{
            properties: {},
            children: [
                // Header
                new Paragraph({
                    text: 'BÀI KIỂM TRA TOÁN HỌC',
                    heading: HeadingLevel.HEADING_1,
                    alignment: AlignmentType.CENTER,
                    spacing: { after: 200 }
                }),

                new Paragraph({
                    text: `Chủ đề: ${topic}`,
                    heading: HeadingLevel.HEADING_2,
                    spacing: { after: 100 }
                }),

                new Paragraph({
                    children: [
                        new TextRun({ text: 'Độ khó: ', bold: true }),
                        new TextRun(config.difficulty)
                    ],
                    spacing: { after: 50 }
                }),

                new Paragraph({
                    children: [
                        new TextRun({ text: 'Tổng số câu: ', bold: true }),
                        new TextRun(`${questions.length} câu`)
                    ],
                    spacing: { after: 200 }
                }),

                // Instructions
                new Paragraph({
                    text: 'Hướng dẫn làm bài:',
                    bold: true,
                    spacing: { after: 100 }
                }),

                new Paragraph({
                    text: '- Đọc kỹ đề bài trước khi trả lời',
                    spacing: { after: 50 }
                }),

                new Paragraph({
                    text: '- Ghi rõ đáp án vào ô trống',
                    spacing: { after: 200 }
                }),

                // Questions
                ...questions.flatMap((q, index) => [
                    new Paragraph({
                        children: [
                            new TextRun({
                                text: `Câu ${index + 1}: `,
                                bold: true,
                                size: 24
                            }),
                            new TextRun({
                                text: q.content,
                                size: 24
                            })
                        ],
                        spacing: { before: 200, after: 100 }
                    }),

                    // Options for multiple choice
                    ...(q.type === 'multiple_choice' && q.options ?
                        q.options.map((opt, i) => new Paragraph({
                            text: `${String.fromCharCode(65 + i)}. ${opt}`,
                            spacing: { after: 50 },
                            indent: { left: 720 }
                        })) : []
                    ),

                    // Answer space
                    new Paragraph({
                        children: [
                            new TextRun({ text: 'Đáp án: ', bold: true }),
                            new TextRun('_'.repeat(30))
                        ],
                        spacing: { after: 100 },
                        indent: { left: 720 }
                    })
                ]),

                // Answer key (if included)
                ...(includeAnswers ? [
                    new Paragraph({
                        text: '',
                        pageBreakBefore: true
                    }),

                    new Paragraph({
                        text: 'ĐÁP ÁN',
                        heading: HeadingLevel.HEADING_1,
                        alignment: AlignmentType.CENTER,
                        spacing: { after: 200 }
                    }),

                    ...questions.map((q, index) => new Paragraph({
                        children: [
                            new TextRun({ text: `Câu ${index + 1}: `, bold: true }),
                            new TextRun(q.correctAnswer || 'N/A')
                        ],
                        spacing: { after: 100 }
                    }))
                ] : [])
            ]
        }]
    });

    const blob = await Packer.toBlob(doc);
    const fileName = `BaiThi_${topic.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.docx`;
    saveAs(blob, fileName);
};
