/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspect, StatementRow, RfidLog, TimelineEvent, ChipRegistration, RevealStep, DebriefCard } from './types';

// Suspect profiles with strictly controlled wording based on PRD v2 Section 2.3
export const suspects: Suspect[] = [
  {
    id: 'nguyen',
    name: 'Nguyễn (Giám đốc tài chính)',
    title: 'Giám đốc tài chính',
    motivation: 'Nợ cá nhân 3.2 tỷ VND đáo hạn trong 45 ngày tới; đang có tranh chấp căng thẳng về quyền sở hữu 23% cổ phần công ty với ông Snakes.',
    opportunity: 'Được nhìn thấy đứng liên tục cạnh quầy bar tự rót và thưởng thức rượu trong khoảng thời gian từ 21:20 đến 21:40.',
    statement: 'Khu tiệc lúc đầu, đứng tại quầy bar từ 21:20 - 21:40. Sau giờ toast ở sân vườn (21:45-22:00), di chuyển lên phòng thư viện ở tầng 2 cùng Luật sư Trà để thảo luận hồ sơ cho đến 22:35.',
    avatarSeed: 'nguyen_cfo'
  },
  {
    id: 'lich',
    name: 'Lích (Thư ký riêng)',
    title: 'Thư ký riêng',
    // Strictly hides logistic/purchasing references here!
    motivation: 'Được hứa hẹn thăng chức lên vị trí Quản lý Vận hành sau nhiều năm cống hiến tận tụy, nhưng tháng trước ông Snakes bất ngờ tuyển một người ngoài về đảm nhiệm đúng vị trí đó.',
    opportunity: 'Ra vào tự do khắp khu vực sảnh tiệc, bar và hành lang suốt buổi tối để lo liệu công tác đón tiếp khách mời.',
    statement: 'Ra vào khu tiệc sảnh chính suốt tối phụ trách đón tiếp. Có mặt tại sân vườn lúc 21:45-22:00 để toast nhóm. Khai báo sau 22:00 mệt mỏi nên đã về phòng ngủ riêng ở khu nhà phụ nghỉ ngơi sớm.',
    avatarSeed: 'lich_secretary'
  },
  {
    id: 'tu',
    name: 'Tú (Kỹ thuật viên hệ thống)',
    title: 'Kỹ thuật viên hệ thống cảm biến',
    motivation: 'Ông Snakes liên tục phàn nàn về chất lượng hệ thống an ninh và dọa sẽ đơn phương chấm dứt hợp đồng bảo trì béo bở với công ty của Tú vào tháng tới.',
    opportunity: 'Trực tiếp thực hiện kiểm tra định kỳ các cảm biến tại quầy bar và lưu trữ hệ thống vào lúc 20:30.',
    statement: 'Kiểm tra hệ thống cảm biến khu bar lúc 20:30 theo lịch bảo trì, sau đó ở lại khu tiệc chung. Từ 21:45 tham gia toast ở sân vườn, rồi ở lại sân vườn hút thuốc và trò chuyện cùng Thư Võ cho đến 22:30.',
    avatarSeed: 'tu_tech'
  },
  {
    id: 'thu_nguyen',
    name: 'Thư Nguyễn (Vợ ông Snakes)',
    title: 'Vợ ông Snakes',
    motivation: 'Là người thừa kế hợp pháp khối tài sản trị giá khoảng 22 tỷ VND theo di chúc mới nhất; vừa âm thầm mua gói bảo hiểm nhân thọ giá trị lớn cho chồng cách đây 2 tuần.',
    opportunity: 'Ghé quầy bar lấy nước lúc 21:10, sau đó tuyên bố không khỏe và về phòng ngủ sớm lúc 21:30. Không ai nhìn thấy hay xác nhận vị trí sau thời gian đó.',
    statement: 'Ở sảnh tiệc chính đến khoảng 21:10 thì ghé quầy bar lấy nước lọc, sau đó mệt nên về thẳng phòng ngủ chính lúc 21:30 để nghỉ ngơi toàn bộ thời gian còn lại của đêm.',
    avatarSeed: 'thunguyen_wife'
  },
  {
    id: 'thu_vo',
    name: 'Thư Võ (Con gái trưởng)',
    title: 'Con gái trưởng của nạn nhân',
    motivation: 'Bị gạch tên khỏi quyền thừa kế trong bản di chúc mới 5 tuần trước; đang làm thủ tục khởi kiện yêu cầu vô hiệu hóa di chúc của cha; cãi vã dữ dội với ông Snakes ngay tại sảnh tiệc.',
    opportunity: 'Đứng cạnh và chạm tay vào quầy bar sảnh chính lúc 21:35 ngay sau trận cãi vã.',
    statement: 'Ở sảnh tiệc, cãi nhau lớn với cha lúc 21:30, đứng lặng một mình cạnh quầy bar lúc 21:35. Sau đó ra sân vườn toast nhóm (21:45-22:00) và ở lại sân vườn hút thuốc nói chuyện cùng Tú tới 22:30.',
    avatarSeed: 'thuvo_daughter'
  },
  {
    id: 'la_cho',
    name: 'La Chô (Đầu bếp riêng)',
    title: 'Đầu bếp riêng của Villa',
    motivation: 'Bị chủ Villa nợ liên tiếp 3 tháng lương với lý do dòng tiền villa gặp khó khăn lớn, dù cô phải chuẩn bị thực đơn cao cấp hằng ngày.',
    opportunity: 'Toàn quyền quản lý khu vực bar tiệc, là người trực tiếp chuẩn bị ly, đá và thực hiện dọn dẹp, khóa quầy bằng khóa từ RFID.',
    statement: 'Đứng phục vụ quầy bar sảnh chính suốt buổi tiệc. Rót ly rượu cuối cùng lúc 21:40 cho Trà và Nguyễn. Dọn quầy, dọn ly sạch và kích hoạt chế độ khóa bar lúc 22:00, sau đó vào khu bếp chính.',
    avatarSeed: 'lacho_chef'
  },
  {
    id: 'tra',
    name: 'Trà (Luật sư riêng)',
    title: 'Luật sư riêng',
    motivation: 'Nắm giữ mọi thông tin bảo mật nhất của gia tộc; vừa trực tiếp soạn thảo và sửa đổi di chúc mới theo yêu cầu đặc biệt của ông Snakes cách đây 3 tuần.',
    opportunity: 'Đứng tại quầy bar trò chuyện cùng Nguyễn và trực tiếp uống ly whisky rót từ chai của ông Snakes vào lúc 21:40.',
    statement: 'Ở sảnh tiệc, đứng uống rượu whisky tại quầy bar cùng Nguyễn lúc 21:40. Sau giờ toast ở sân vườn (21:45-22:00), cùng Nguyễn lên phòng thư viện ở tầng 2 thảo luận hồ sơ vụ kiện di chúc đến 22:35.',
    avatarSeed: 'tra_lawyer'
  }
];

// Table 1 data: Statements and Confirmations (PRD v2 Section 3.1)
export const statementsData: StatementRow[] = [
  {
    name: 'Nguyễn (Giám đốc tài chính)',
    timeframe1: 'Khu tiệc, đứng quầy 21:20 - 21:40',
    timeframe2: 'Sân vườn',
    timeframe3: 'Thư viện tầng 2 cùng Luật sư Trà',
    confirmations: 'Nhiều người thấy đứng quầy; Có mặt trong ảnh chụp nhóm lúc toast; Luật sư Trà xác nhận chéo ở thư viện.'
  },
  {
    name: 'Lích (Thư ký riêng)',
    timeframe1: 'Ra vào khu tiệc, phụ trách đón khách',
    timeframe2: 'Sân vườn',
    timeframe3: 'Khai báo: Về phòng ngủ riêng nghỉ ngơi sớm',
    confirmations: 'Có mặt trong ảnh chụp nhóm lúc toast; Không có bất kỳ ai hoặc thiết bị cảm biến, camera, log máy nào xác nhận sau 22:00.'
  },
  {
    name: 'Tú (Kỹ thuật viên hệ thống)',
    timeframe1: 'Kiểm tra cảm biến khu bar lúc 20:30, sau đó ở khu tiệc chung',
    timeframe2: 'Sân vườn',
    timeframe3: 'Sân vườn hút thuốc cùng Thư Võ (đến 22:30)',
    confirmations: 'Có mặt trong ảnh toast; Thư Võ xác nhận chéo; Biểu đồ cảm biến sân vườn ghi nhận mật độ khớp đúng 2 người.'
  },
  {
    name: 'Thư Nguyễn (Vợ ông Snakes)',
    timeframe1: 'Ở sảnh tiệc chung đến 21:10 rồi về phòng ngủ chính',
    timeframe2: 'Khai báo: Trong phòng ngủ chính',
    timeframe3: 'Khai báo: Trong phòng ngủ chính',
    confirmations: 'Nhiều người thấy rời tiệc lúc 21:30; Tuyệt đối không có ai xác nhận hay kiểm chứng được sau đó.'
  },
  {
    name: 'Thư Võ (Con gái trưởng)',
    timeframe1: 'Khu tiệc; cãi nhau với cha lúc 21:30; đứng cạnh quầy lúc 21:35',
    timeframe2: 'Sân vườn',
    timeframe3: 'Sân vườn cùng Tú (đến 22:30)',
    confirmations: 'Nhiều người chứng kiến cãi nhau; Có mặt trong ảnh toast; Tú xác nhận chéo; Cảm biến sân vườn khớp mật độ.'
  },
  {
    name: 'La Chô (Đầu bếp riêng)',
    timeframe1: 'Phục vụ quầy bar, rót vòng rượu cuối cùng lúc 21:40',
    timeframe2: 'Dọn dẹp quầy bar, kích hoạt khóa từ RFID lúc 22:00',
    timeframe3: 'Trong khu bếp chính dọn dẹp',
    confirmations: 'Nhiều người thấy phục vụ; Log RFID hệ thống ghi nhận đóng cửa khu bar lúc 22:00; Log RFID bếp chính lúc 22:05.'
  },
  {
    name: 'Trà (Luật sư riêng)',
    timeframe1: 'Khu tiệc; uống ly whisky rót từ chai của ông Snakes lúc 21:40',
    timeframe2: 'Sân vườn',
    timeframe3: 'Thư viện tầng 2 cùng Nguyễn',
    confirmations: 'Nhiều khách thấy uống rượu; Có mặt trong ảnh toast; Nguyễn xác nhận chéo ở thư viện; Hệ thống ghi nhận cuộc gọi công vụ phát ra từ điện thoại bàn thư viện lúc 23:30.'
  }
];

export const statementCaption = 'Biên bản phục vụ: Đầu bếp La Chô rót vòng whisky cuối từ chai riêng của ông Snakes cho Trà và Nguyễn lúc 21:40. Cả ba người xác nhận độc lập chi tiết này và cả hai người uống rượu đều khỏe mạnh suốt đêm.';

// Table 2 data: RFID logs (PRD v2 Section 3.2)
export const rfidLogs: RfidLog[] = [
  { chip: '#A1', time: '20:05', door: 'Khu quầy Bar', note: 'Mở cửa phục vụ tiệc kỷ niệm' },
  { chip: '#A2', time: '20:30', door: 'Khu quầy Bar', note: 'Kiểm tra bảo trì cảm biến chuyển động định kỳ' },
  { chip: '#A1', time: '22:00', door: 'Khu quầy Bar', note: 'Kích hoạt khóa khu Bar (chế độ giới hạn sau tiệc)' },
  { chip: '#A1', time: '22:05', door: 'Bếp chính', note: 'Nhân viên vào dọn rửa' },
  { chip: '#A3', time: '22:17', door: 'Khu quầy Bar', note: 'Chip hợp lệ mở khóa thành công, không có tên gán trong cơ sở dữ liệu hiện tại' },
  { chip: '#A0', time: '22:32', door: 'Khu quầy Bar', note: 'Chip cá nhân của chủ tịch Snakes mở cửa lấy ly nightcap' }
];

export const rfidCaption = 'Danh tính người được giao từng mã chip cụ thể được lưu trữ trong Sổ đăng ký chip RFID bản giấy do quản gia quản lý. Hiện quản gia đang trên đường di chuyển khẩn cấp mang sổ về villa.';

// Table 3 data: 30-day Timeline (PRD v2 Section 3.3)
export const timelineEvents: TimelineEvent[] = [
  { timeframe: '5 tuần trước', event: 'Thư Võ bị truất quyền thừa kế trong di chúc mới; lập tức chuẩn bị hồ sơ kiện vô hiệu di chúc.' },
  { timeframe: '3 tuần trước', event: 'Luật sư Trà tiến hành sửa đổi, bổ sung di chúc theo yêu cầu đặc biệt của ông Snakes.' },
  { timeframe: '3 tuần trước', event: 'Quản lý vận hành mới (được tuyển từ ngoài vào thay thế thư ký) bắt đầu quá trình bàn giao công việc.' },
  { timeframe: '3 tuần trước', event: 'Villa Sinofa chính thức thông báo "gặp khó khăn dòng tiền tạm thời", bắt đầu nợ lương tháng thứ 3 liên tiếp của đầu bếp La Chô.' },
  { timeframe: '2 tuần trước', event: 'Vợ Thư Nguyễn hoàn tất thủ tục mua gói bảo hiểm nhân thọ giá trị cao cho chồng.' },
  { timeframe: '2 tuần trước', event: 'Chip dự phòng #A3 được báo cáo thất lạc lên ban quản lý villa.' },
  { timeframe: '1 tuần trước', event: 'Chủ tịch Snakes phàn nàn gay gắt chất lượng hệ thống cảm biến, dọa chấm dứt hợp đồng bảo trì với công ty của Tú.' },
  { timeframe: '2 ngày trước', event: 'Chủ tịch Snakes đặt lịch làm việc trực tiếp với Đơn vị kiểm toán độc lập bên ngoài vào sáng thứ Hai tới.' }
];

// Locked Document - RFID Register (PRD v2 Section 3.8)
export const chipRegistrations: ChipRegistration[] = [
  { chip: '#A0', owner: 'Ông Snakes', note: 'Chip cá nhân, luôn mang bên người' },
  { chip: '#A1', owner: 'Đầu bếp La Chô', note: 'Quyền truy cập khu bếp và quầy bar chính' },
  { chip: '#A2', owner: 'Kỹ thuật viên Tú', note: 'Quyền bảo trì toàn bộ cảm biến villa' },
  { chip: '#A3', owner: 'Chip dự phòng, giao cho người phụ trách hậu cần và mua sắm hằng ngày của villa', note: 'Bị báo cáo thất lạc 2 tuần trước. Quyền truy cập chưa được hủy trên hệ thống trung tâm' }
];

// Chart series data (PRD v2 Section 3.4 - 3.7)
export const sensorBarChartData = [
  { time: '20:00', signals: 6 },
  { time: '20:15', signals: 5 },
  { time: '20:30', signals: 7 },
  { time: '20:45', signals: 5 },
  { time: '21:00', signals: 6 },
  { time: '21:15', signals: 7 },
  { time: '21:30', signals: 8 },
  { time: '21:45', signals: 1 }, // Represents 21:58 La Cho dọn quầy
  { time: '22:00', signals: 0 },
  { time: '22:15', signals: 1 }, // Represents 22:17 chip #A3
  { time: '22:30', signals: 1 }, // Represents 22:32 ông Snakes
  { time: '22:45', signals: 0 }
];

export const sensorGardenChartData = [
  { time: '21:30', signals: 3 },
  { time: '21:45', signals: 14 }, // Toàn bộ khách toast lúc này
  { time: '22:00', signals: 3 }, // Thư Võ & Tú
  { time: '22:15', signals: 3 }, // Thư Võ & Tú
  { time: '22:30', signals: 1 },
  { time: '22:45', signals: 0 }
];

export const financialChartData = [
  { quarter: 'Q1', diff: 15 },
  { quarter: 'Q2', diff: 30 },
  { quarter: 'Q3', diff: 60 },
  { quarter: 'Q4', diff: 90 },
  { quarter: 'Q5', diff: 120 },
  { quarter: 'Q6', diff: 150 },
  { quarter: 'Q7', diff: 190 },
  { quarter: 'Q8', diff: 230 } // Total cummulative is 885 million VND
];

// Gantt data structured for alibi timeline
export const ganttData = [
  { id: 'nguyen', name: 'Nguyễn (Giám đốc tài chính)', ranges: [{ start: '21:00', end: '22:35', confirmed: true }] },
  { id: 'lich', name: 'Lích (Thư ký riêng)', ranges: [{ start: '21:00', end: '22:00', confirmed: true }, { start: '22:00', end: '22:35', confirmed: false }] },
  { id: 'tu', name: 'Tú (Kỹ thuật viên)', ranges: [{ start: '21:00', end: '22:30', confirmed: true }] },
  { id: 'thu_nguyen', name: 'Thư Nguyễn (Vợ nạn nhân)', ranges: [{ start: '21:00', end: '21:30', confirmed: true }, { start: '21:30', end: '22:35', confirmed: false }] },
  { id: 'thu_vo', name: 'Thư Võ (Con gái trưởng)', ranges: [{ start: '21:00', end: '22:30', confirmed: true }] },
  { id: 'la_cho', name: 'La Chô (Đầu bếp)', ranges: [{ start: '21:00', end: '22:05', confirmed: true }] },
  { id: 'tra', name: 'Trà (Luật sư riêng)', ranges: [{ start: '21:00', end: '22:35', confirmed: true }] }
];

// Reveal sequence stages (PRD v2 Section 2.4)
export const revealSteps: RevealStep[] = [
  {
    step: 1,
    title: 'Bước 1: Chai rượu hoàn toàn sạch trước 21:40',
    description: 'Chìa khóa nằm ở việc khoanh vùng thời điểm chất độc được thả vào chai rượu whisky riêng của ông Snakes.',
    evidenceHighlight: 'Lời khai của Nguyễn, Trà và đầu bếp La Chô',
    detailedExplanation: 'Đầu bếp La Chô đã rót vòng whisky cuối cùng từ chính chai đó cho Trà và Nguyễn lúc 21:40. Độc phát tác trong vòng 30 đến 60 phút, nhưng cả hai đều khỏe mạnh bình thường suốt đêm. Điều này chứng minh tuyệt đối: trước 21:40, chai rượu chưa có độc! Toàn bộ cơ hội tiếp cận trước 21:40 của Thư Nguyễn (21:10), Tú (20:30), Nguyễn (21:20-21:40), Thư Võ (21:35), Trà (21:40) đều bị loại trừ đồng loạt.',
    targetFocus: 'table1'
  },
  {
    step: 2,
    title: 'Bước 2: Khoảng lặng 21:45 đến 22:00',
    description: 'Bằng chứng ảnh nhóm chụp toast ngoài sân vườn chứng minh tất cả khách khứa đều rời khỏi sảnh chính trong 15 phút này.',
    evidenceHighlight: 'Biểu đồ cảm biến khu bar (Line Chart)',
    detailedExplanation: 'Hoạt động cảm biến khu bar rơi thẳng về không (0) trong suốt khung toast sân vườn của cả biệt thự. Chỉ có duy nhất một tín hiệu đơn lẻ lúc 21:58. Không có bất kỳ tín hiệu ẩn hay hoạt động đáng ngờ nào khác, chứng tỏ không ai có thể lén vào khu bar mà không để lại dấu vết ghi nhận tự động.',
    targetFocus: 'chart1'
  },
  {
    step: 3,
    title: 'Bước 3: Giải mã tín hiệu 21:58',
    description: 'Tín hiệu trông đáng ngờ nhất, xuất hiện ngay khi cả tiệc vừa di chuyển ra vườn, hóa ra lại có một lời giải thích hoàn toàn vô hại.',
    evidenceHighlight: 'Log RFID và Lời khai của La Chô',
    detailedExplanation: 'Đúng 22:00, đầu bếp La Chô hoàn tất thu dọn bar và kích hoạt thẻ khóa RFID để khóa toàn bộ khu quầy rượu sau tiệc. Tín hiệu cảm biến lúc 21:58 chính là lúc cô đang đi lại dọn dẹp các ly rượu thừa cuối cùng trước khi chạm thẻ đóng quầy. Log máy đã giải thích trọn vẹn và giải oan hoàn toàn cho cô.',
    targetFocus: 'table2'
  },
  {
    step: 4,
    title: 'Bước 4: Tín hiệu 22:17 và chip bí ẩn #A3',
    description: 'Khoảng trống chí mạng xuất hiện giữa lúc bar đã khóa (22:00) và lúc ông Snakes đi vào rót rượu trước khi đi ngủ (22:32).',
    evidenceHighlight: 'RFID Log - Lần mở cửa bất hợp pháp',
    detailedExplanation: 'RFID Log ghi nhận: lúc 22:17, cửa quầy bar bị mở bởi thẻ chip mã #A3 - được hệ thống cảnh báo là chip hợp lệ nhưng chưa gán tên cụ thể trên cơ sở dữ liệu. Cảm biến chuyển động cũng ghi nhận đúng 1 tín hiệu tại thời điểm này. Đây là lần mở cửa duy nhất trong sảnh tối. Bất kỳ ai giữ chip #A3 chính là hung thủ đã lén tra độc vào chai whisky.',
    targetFocus: 'table2_highlight'
  },
  {
    step: 5,
    title: 'Bước 5: Nối chức năng và danh tính của chip #A3',
    description: 'Làm thế nào để xác định chủ nhân thực tế của thẻ chip dự phòng vô danh này?',
    evidenceHighlight: 'Sổ đăng ký chip RFID & Chú thích Biểu đồ tài chính',
    detailedExplanation: 'Sổ đăng ký chip chỉ ra chip #A3 là chip dự phòng giao cho "người phụ trách hậu cần và mua sắm hằng ngày của villa", đã báo thất lạc 2 tuần trước nhưng chưa hủy quyền trên hệ thống. Đối chiếu với chú thích Biểu đồ tài chính 8 quý: "các khoản chi phát sinh được duyệt qua quy trình mua sắm nội bộ do Thư ký riêng phụ trách". Hai cụm từ mô tả chung một vai trò quản lý chi tiêu. Người giữ chip dự phòng này chính là Thư ký riêng - anh Lích!',
    targetFocus: 'locked_doc'
  },
  {
    step: 6,
    title: 'Bước 6: Động cơ thật sự và Khung giờ hành án quyết định',
    description: 'Vì sao hành vi tội ác lại được thực hiện chuẩn xác và tàn độc vào chính đêm thứ Bảy này?',
    evidenceHighlight: 'Biểu đồ chênh lệch tài chính & Bảng 3 (Dòng thời gian 30 ngày)',
    detailedExplanation: 'Biểu đồ 3 cho thấy chênh lệch giữa ngân sách và chi thực tế tăng vọt lũy kế tới gần 900 triệu VND (nguồn gốc của "khó khăn dòng tiền" khiến đầu bếp bị nợ lương) do Lích rút ruột quỹ chi tiêu vận hành suốt 2 năm. Khi một quản lý vận hành mới được tuyển về để bàn giao công việc từ 3 tuần trước, và ông Snakes bất ngờ chốt lịch làm việc với Kiểm toán độc lập vào Sáng thứ Hai (chỉ 36 tiếng sau tiệc), Lích biết anh sẽ bị lộ hoàn toàn. Do đó, anh đã báo mất thẻ chip #A3 từ 2 tuần trước làm vỏ bọc, lén đột nhập lúc 22:17 để hạ độc ông Snakes, cứu vãn bản thân khỏi vòng lao lý.',
    targetFocus: 'chart3'
  }
];

// Debrief / Exoneration cards (PRD v2 Section 2.5)
export const debriefCards: DebriefCard[] = [
  {
    id: 'nguyen',
    name: 'Nguyễn (Giám đốc tài chính)',
    title: 'Giám đốc tài chính',
    suspiciousWhy: 'Nợ cá nhân cực lớn (3.2 tỷ VND), tranh chấp 23% cổ phần, tự tay đứng quầy rót rượu suốt 20 phút trước tiệc.',
    exoneratedBy: 'Đã trực tiếp uống whisky từ chính chai của ông Snakes lúc 21:40 và hoàn toàn khỏe mạnh. Sau đó có alibi vững chắc ở thư viện cùng Luật sư Trà.',
    dataLesson: 'Bài học: Người ở gần hiện trường nhất được giải oan bởi chính dữ liệu tiêu thụ. Đừng để mức độ đáng nghi lấn át sự thật thời gian.'
  },
  {
    id: 'tra',
    name: 'Trà (Luật sư riêng)',
    title: 'Luật sư riêng',
    suspiciousWhy: 'Biết rõ mọi bí mật di chúc mới và vừa sửa đổi nó cách đây 3 tuần.',
    exoneratedBy: 'Cùng uống whisky vòng 21:40 tại quầy; sau đó có alibi xác nhận chéo tại thư viện và log cuộc gọi công vụ lúc 23:30 xác thực vị trí.',
    dataLesson: 'Bài học: Một mô típ/pattern rất hấp dẫn nhưng nếu nó trả lời sai câu hỏi cốt lõi về thời gian (timestamp) thì nó hoàn toàn vô dụng.'
  },
  {
    id: 'thu_nguyen',
    name: 'Thư Nguyễn (Vợ ông Snakes)',
    title: 'Vợ ông Snakes',
    suspiciousWhy: 'Có động cơ tài chính lớn nhất (22 tỷ di chúc), gói bảo hiểm nhân thọ mới mua, không có bất kỳ ai xác nhận alibi suốt đêm.',
    exoneratedBy: 'Đã về phòng ngủ từ 21:30 - tức 10 phút trước thời điểm chai rượu được chứng minh vẫn hoàn toàn sạch. Cô cũng không sở hữu hay giữ bất kỳ mã chip RFID nào để vào bar sau giờ khóa.',
    dataLesson: 'Bài học: Động cơ lớn nhất cộng với việc không có alibi chứng thực vẫn thất bại hoàn toàn trước một mốc dấu thời gian (timestamp) cứng.'
  },
  {
    id: 'thu_vo',
    name: 'Thư Võ (Con gái trưởng)',
    title: 'Con gái trưởng của nạn nhân',
    suspiciousWhy: 'Bị tước quyền thừa kế, cãi vã dữ dội công khai tại tiệc, đứng chạm tay vào bar lúc 21:35.',
    exoneratedBy: 'Cơ hội tiếp cận quầy bar lúc 21:35 vô nghĩa vì chai rượu sạch tới 21:40. Khung giờ từ 22:05-22:30 được chứng thực bởi Tú ngoài vườn, khớp chính xác với dữ liệu máy cảm biến sân vườn ghi nhận mật độ 2 người.',
    dataLesson: 'Bài học: Kẻ gây ồn ào nhất chưa chắc đã là thủ phạm. Alibi chéo của con người có thể được kiểm chứng khách quan bằng máy móc trung lập.'
  },
  {
    id: 'tu',
    name: 'Tú (Kỹ thuật viên hệ thống)',
    title: 'Kỹ thuật viên cảm biến',
    suspiciousWhy: 'Bị dọa cắt hợp đồng bảo trì, nắm quyền quản trị và chỉnh sửa log cảm biến hệ thống, có thẻ chip hợp lệ #A2.',
    exoneratedBy: 'Chip bảo trì #A2 không hề xuất hiện tại khu bar sau 22:00. Alibi sân vườn cùng Thư Võ từ 22:05-22:30 hoàn hảo và khớp chéo với cảm biến máy.',
    dataLesson: 'Bài học: Nghi ngờ độ trung thực của dữ liệu là một phản xạ tốt của nhà khoa học dữ liệu, nhưng hãy kiểm định nó bằng tính nhất quán chéo giữa các nguồn độc lập.'
  },
  {
    id: 'la_cho',
    name: 'La Chô (Đầu bếp riêng)',
    title: 'Đầu bếp riêng',
    suspiciousWhy: 'Nghi phạm hiển nhiên nhất: bị nợ lương, nắm giữ chìa khóa, toàn quyền khu bar, trực tiếp rót rượu và là người dọn dẹp cuối cùng.',
    exoneratedBy: 'Tín hiệu cảm biến lúc 21:58 là lúc cô dọn ly và kích hoạt khóa quầy lúc 22:00. Chip #A1 sau 22:00 chỉ xuất hiện ở khu bếp. Nếu độc được cho vào khi cô rót lúc 21:40, Trà và Nguyễn đã tử vong từ lâu.',
    dataLesson: 'Bài học: Log máy giải oan cho nghi phạm hiển nhiên nhất. Chi tiết nợ lương hóa ra lại là chỉ dấu dẫn về lỗ hổng ngân sách do kẻ rút ruột quỹ gây ra.'
  },
  {
    id: 'trap_card',
    name: 'Bẫy ngược: Tín hiệu 21:58 vs 22:17',
    title: 'Phân tích nhiễu dữ liệu',
    suspiciousWhy: 'Tại sao rất nhiều điều tra viên tập trung nghi ngờ tín hiệu cảm biến lúc 21:58 hơn là 22:17?',
    exoneratedBy: 'Tín hiệu 21:58 xảy ra ngay khi đám đông vừa tản ra vườn, tạo cảm giác trực giác rất mạnh về một vụ án "chớp thời cơ". Nhưng dữ liệu RFID ghi nhận lúc đó là đầu bếp khóa quầy. Tín hiệu 22:17 lặng lẽ hơn, chỉ kích hoạt một lần duy nhất, mới chính là thời điểm tội ác thực sự.',
    dataLesson: 'Bài học: Trực giác thường bị đánh lừa bởi những điểm dữ liệu "nổi bật, ồn ào". Tư duy khoa học dữ liệu đòi hỏi ta tìm kiếm sự bất thường thực sự ở những nơi yên ắng nhất.',
    isBankTrap: true
  }
];
