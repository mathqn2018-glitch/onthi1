import { GradeLevel, GradeContent } from '../types';

/**
 * Nội dung toán học theo chương trình chuẩn 2018
 * Bộ sách: Kết Nối Tri Thức - Bộ Giáo Dục và Đào Tạo
 */

export const GRADE_CONTENT: Record<GradeLevel, GradeContent> = {
    '10': {
        grade: '10',
        topics: [
            // Đại số
            'Mệnh đề - Tập hợp',
            'Các số đặc trưng của mẫu dữ liệu',
            'Hàm số và đồ thị',
            'Hàm số bậc hai',
            'Phương trình quy về phương trình bậc nhất, bậc hai',
            'Hệ phương trình bậc nhất hai ẩn',
            'Bất phương trình bậc nhất hai ẩn',

            // Hình học
            'Vectơ trong mặt phẳng tọa độ',
            'Tích vô hướng của hai vectơ',
            'Các hệ thức lượng trong tam giác và giải tam giác',
            'Phương trình đường thẳng',
            'Phương trình đường tròn',
            'Ba đường conic',

            // Thống kê và xác suất
            'Xác suất của biến cố'
        ],
        description: 'Toán 10 - Kết Nối Tri Thức: Đại số, Hình học tọa độ, Thống kê'
    },

    '11': {
        grade: '11',
        topics: [
            // Đại số và Giải tích
            'Hàm số lượng giác',
            'Phương trình lượng giác cơ bản',
            'Phương trình lượng giác thường gặp',
            'Dãy số',
            'Cấp số cộng',
            'Cấp số nhân',
            'Giới hạn của dãy số',
            'Giới hạn của hàm số',
            'Hàm số liên tục',

            // Hình học không gian
            'Đường thẳng và mặt phẳng trong không gian',
            'Quan hệ song song trong không gian',
            'Quan hệ vuông góc trong không gian',
            'Khoảng cách trong không gian',
            'Thể tích khối đa diện',

            // Thống kê và xác suất
            'Các số đặc trưng đo xu thế trung tâm',
            'Các số đặc trưng đo độ phân tán',
            'Biến cố hợp và biến cố giao'
        ],
        description: 'Toán 11 - Kết Nối Tri Thức: Lượng giác, Giới hạn, Hình học không gian'
    },

    '12': {
        grade: '12',
        topics: [
            // Giải tích
            'Khái niệm đạo hàm',
            'Các quy tắc tính đạo hàm',
            'Đạo hàm cấp hai',
            'Vi phân',
            'Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số',
            'Ứng dụng đạo hàm để giải quyết một số bài toán thực tiễn',
            'Nguyên hàm',
            'Tích phân',
            'Ứng dụng của tích phân',

            // Hàm số mũ và logarit
            'Lũy thừa',
            'Hàm số mũ và hàm số logarit',
            'Phương trình mũ và phương trình logarit',
            'Bất phương trình mũ và bất phương trình logarit',

            // Hình học không gian
            'Khối tròn xoay (Khối nón, khối trụ, khối cầu)',
            'Phương pháp tọa độ trong không gian',

            // Số phức
            'Số phức',
            'Cộng, trừ, nhân, chia số phức',
            'Phương trình bậc hai với hệ số thực'
        ],
        description: 'Toán 12 - Kết Nối Tri Thức: Đạo hàm, Tích phân, Mũ-Logarit, Số phức'
    },

    'foundation': {
        grade: 'foundation',
        topics: [
            'Số học cơ bản và phép tính',
            'Phân số và số thập phân',
            'Tỉ lệ và phần trăm',
            'Phương trình bậc nhất một ẩn',
            'Bất phương trình bậc nhất một ẩn',
            'Hệ phương trình bậc nhất hai ẩn cơ bản',
            'Hình học phẳng: Tam giác, tứ giác',
            'Định lý Pythagore',
            'Diện tích và chu vi các hình cơ bản'
        ],
        description: 'Nền tảng toán THCS - Dành cho học sinh cần ôn lại kiến thức cơ bản'
    }
};

/**
 * Get topics for a specific grade level
 */
export const getGradeTopics = (grade: GradeLevel): string[] => {
    return GRADE_CONTENT[grade]?.topics || [];
};

/**
 * Get description for a specific grade level
 */
export const getGradeDescription = (grade: GradeLevel): string => {
    return GRADE_CONTENT[grade]?.description || '';
};

/**
 * Get all available grades
 */
export const getAvailableGrades = (): GradeLevel[] => {
    return ['10', '11', '12', 'foundation'];
};

/**
 * Get grade display name
 */
export const getGradeDisplayName = (grade: GradeLevel): string => {
    if (grade === 'foundation') return 'Mất gốc - Ôn lại từ đầu';
    return `Lớp ${grade}`;
};
