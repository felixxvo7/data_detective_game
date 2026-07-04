/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Key, 
  ChevronRight, 
  Compass, 
  TrendingUp, 
  FileLock, 
  HelpCircle,
  Award,
  AlertCircle,
  ThumbsUp,
  ThumbsDown,
  Calendar,
  Lock,
  Unlock
} from 'lucide-react';
import { revealSteps, suspects } from '../data';
import { VoteData } from '../types';
import { 
  InteractiveBarSensorChart, 
  InteractiveFinancialBarChart, 
  InteractiveGanttChart 
} from './CustomCharts';

interface RevealScreenProps {
  userVote: VoteData | null;
  onAdvanceToDebrief: () => void;
}

export default function RevealScreen({ userVote, onAdvanceToDebrief }: RevealScreenProps) {
  const [isConfirmed, setIsConfirmed] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  // Dynamic lists for text display
  const evidenceLabelsMap: Record<string, string> = {
    'serving_log_2140': 'Biên bản vòng rót whisky lúc 21:40 (chứng minh chai rượu vẫn sạch)',
    'rfid_chip_a3': 'RFID Log - Sự xuất hiện của thẻ chip lạ #A3 lúc 22:17',
    'bar_sensor_chart': 'Biểu đồ 1 - Hoạt động cảm biến hồng ngoại khu bar sẫm tối',
    'rfid_register_book': 'Sổ đăng ký chip RFID bản cứng (nối chip #A3 với mảng việc mua sắm)',
    'financial_deficit_chart': 'Biểu đồ 3 - Thâm hụt tài chính 8 quý liên tiếp do Lích duyệt chi',
    'gantt_alibi_chart': 'Biểu đồ 2 - Khoảng xám tự khai không có alibi của Lích',
    'other_evidence': 'Khác (Các phát hiện logic gián tiếp kết hợp)'
  };

  const handleNext = () => {
    if (currentStep < revealSteps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  const userSelectedSuspect = suspects.find(s => s.id === userVote?.suspectId);
  const isSuspectCorrect = userVote?.suspectId === 'lich';
  const isEvidenceCorrect = userVote?.evidenceId === 'rfid_chip_a3' || userVote?.evidenceId === 'rfid_register_book';

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* PHASE 1: SPOILER CONFIRMATION GATE */}
      {!isConfirmed ? (
        <div className="max-w-md mx-auto text-center space-y-6 bg-primary-light/40 border border-primary-lighter rounded-2xl p-8 backdrop-blur-md shadow-2xl">
          <div className="flex justify-center">
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-full text-red-400">
              <FileLock className="w-12 h-12" />
            </div>
          </div>
          <div className="space-y-2">
            <h3 className="font-serif text-2xl font-bold text-accent">Mở hồ sơ mật giải mã án mạng?</h3>
            <p className="text-xs text-text-on-dark font-sans leading-relaxed">
              Khu vực này chứa toàn bộ diễn giải chuỗi chứng cứ, vạch trần danh tính thủ phạm duy nhất và động cơ thực tế.
            </p>
          </div>

          <div className="bg-red-950/20 p-3.5 rounded-lg border border-red-900 text-left text-[11px] leading-relaxed text-red-300 flex gap-2 items-start font-sans">
            <AlertCircle className="w-5 h-5 flex-shrink-0 text-red-400 mt-0.5" />
            <p>
              <strong>CẢNH BÁO SPOILER:</strong> Chỉ bấm nút mở khi tất cả người chơi trong phòng đã hoàn tất vote, và người hướng dẫn (Facilitator) yêu cầu cả phòng cùng theo dõi để thảo luận.
            </p>
          </div>

          <button
            onClick={() => setIsConfirmed(true)}
            className="w-full py-3 bg-accent hover:bg-[#bfaeff] text-primary font-bold rounded-xl text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 cursor-pointer"
          >
            Đồng ý mở hồ sơ mật &rarr;
          </button>
        </div>
      ) : (
        /* PHASE 2: 6-STEP SLIDE DECK OR FINAL REVEAL REPORT */
        <div className="space-y-6">
          {!isFinished ? (
            /* 6-STEP REVEAL SLIDES */
            <div className="bg-[#0d0d0d] border border-accent/30 rounded-2xl shadow-2xl p-6 md:p-8 flex flex-col justify-between min-h-[500px]">
              {/* Step indicator header */}
              <div className="flex justify-between items-center border-b border-primary-lighter/40 pb-4 mb-4">
                <span className="text-xs font-mono tracking-wider text-accent uppercase font-semibold">
                  SỰ THẬT TỪNG BƯỚC • BƯỚC {currentStep + 1} / 6
                </span>
                <div className="flex gap-1">
                  {revealSteps.map((_, idx) => (
                    <span 
                      key={idx} 
                      className={`w-3.5 h-1.5 rounded-full transition-all duration-300 ${
                        idx === currentStep ? 'bg-accent w-6' : idx < currentStep ? 'bg-accent/70' : 'bg-primary-lighter/40'
                      }`}
                    ></span>
                  ))}
                </div>
              </div>

              {/* Dynamic Step Content */}
              <div className="space-y-6 py-2 flex-1">
                <div>
                  <h3 className="font-serif text-lg md:text-2xl font-bold text-accent leading-tight">
                    {revealSteps[currentStep].title}
                  </h3>
                  <p className="text-xs text-text-muted mt-1 italic font-serif">
                    Bằng chứng then chốt: {revealSteps[currentStep].evidenceHighlight}
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Detailed Explanation text */}
                  <div className="lg:col-span-6 space-y-4">
                    <p className="text-xs md:text-sm text-text-on-dark leading-relaxed font-sans">
                      {revealSteps[currentStep].description}
                    </p>
                    <div className="bg-primary/50 p-4 rounded-xl border border-primary-lighter leading-relaxed text-xs md:text-sm text-text-on-dark font-sans shadow-inner">
                      {revealSteps[currentStep].detailedExplanation}
                    </div>
                  </div>

                  {/* Contextual Visualizer embeds directly in steps */}
                  <div className="lg:col-span-6 bg-primary/20 rounded-xl border border-primary-lighter/30 p-2 overflow-hidden">
                    {revealSteps[currentStep].targetFocus === 'table1' && (
                      <div className="bg-[#050505] text-[#e0e0e0] p-4 rounded-lg font-sans text-xs border border-accent/20 shadow-lg">
                        <span className="font-mono text-[9px] uppercase tracking-wider text-accent bg-accent/10 border border-accent/20 px-2 py-0.5 rounded font-bold">
                          Trích lục Bảng 1
                        </span>
                        <h5 className="font-serif font-bold text-sm text-accent mt-2 mb-1.5 border-b border-primary-lighter pb-1">
                          Biên bản vòng rượu cuối (21:40)
                        </h5>
                        <p className="leading-relaxed italic text-text-muted text-[11px]">
                          "Đầu bếp La Chô rót whisky từ chai riêng của ông Snakes cho Luật sư Trà và CFO Nguyễn lúc 21:40. Cả ba xác nhận chai sạch. Độc phát tác sau 30-60 phút. Trà và Nguyễn khỏe mạnh tới sáng."
                        </p>
                        <div className="mt-3 bg-[#0d0d0d] border border-accent/25 text-accent font-mono text-[10px] p-2 rounded text-center font-semibold">
                          KẾT LUẬN: ĐỘC CHỈ CÓ THỂ ĐƯỢC THẢ VÀO SAU 21:40
                        </div>
                      </div>
                    )}

                    {revealSteps[currentStep].targetFocus === 'chart1' && (
                      <div className="scale-95 origin-top transition-transform">
                        <InteractiveBarSensorChart />
                        <div className="text-center text-[10px] text-accent mt-2 font-mono">
                          🔍 Cảm biến không ghi nhận chuyển động nào trong giờ toast sân vườn (21:45-22:00) ngoài 21:58
                        </div>
                      </div>
                    )}

                    {revealSteps[currentStep].targetFocus === 'table2' && (
                      <div className="bg-[#050505] text-[#e0e0e0] p-4 rounded-lg font-sans text-xs border border-accent/20 shadow-lg space-y-3">
                        <span className="font-mono text-[9px] uppercase tracking-wider text-accent bg-accent/10 px-2 py-0.5 rounded font-bold">
                          Trích lục RFID Log & Khai báo
                        </span>
                        <div className="bg-[#0d0d0d] p-2.5 rounded border border-primary-lighter">
                          <div className="font-mono text-[10px] font-bold">21:58 • Cảm biến Bar nhận tín hiệu</div>
                          <div className="font-mono text-[10px] font-bold text-accent mt-1">22:00 • Chip #A1 (La Chô) kích hoạt KHÓA QUẦY</div>
                        </div>
                        <p className="text-[11px] leading-relaxed text-text-muted italic">
                          Tín hiệu 21:58 là đầu bếp đang di dọn ly cuối cùng trước khi chạm thẻ từ để khóa bar lúc 22:00. Log máy minh oan cho cô.
                        </p>
                      </div>
                    )}

                    {revealSteps[currentStep].targetFocus === 'table2_highlight' && (
                      <div className="bg-[#050505] text-[#e0e0e0] p-4 rounded-lg font-sans text-xs border border-red-500/30 shadow-lg space-y-3">
                        <span className="font-mono text-[9px] uppercase tracking-wider text-red-400 bg-red-950/20 px-2 py-0.5 rounded font-bold">
                          RFID Log - Lỗ hổng đột nhập
                        </span>
                        <div className="bg-red-950/20 p-3 rounded border border-red-900/50 font-mono text-[11px] font-bold text-red-400 animate-pulse">
                          ⚠️ 22:17 • CHIP #A3 quẹt mở sảnh Bar thành công
                        </div>
                        <p className="text-[11px] leading-relaxed text-text-muted font-sans">
                          Đây là lần mở sảnh bar duy nhất sau khi sảnh đã khóa (22:00) và trước khi ông Snakes vào (22:32). Ai sở hữu chip #A3 là kẻ thủ ác.
                        </p>
                      </div>
                    )}

                    {revealSteps[currentStep].targetFocus === 'locked_doc' && (
                      <div className="bg-[#050505] text-[#e0e0e0] p-4 rounded-lg font-sans text-xs border border-primary-lighter text-[#e0e0e0] shadow-lg space-y-3">
                        <span className="font-mono text-[9px] uppercase tracking-wider text-accent bg-accent/10 px-2 py-0.5 rounded font-bold">
                          Chắp nối hai văn bản trung lập
                        </span>
                        <div className="space-y-2 text-[11px] leading-relaxed">
                          <div className="p-2 bg-[#0d0d0d] rounded border border-primary-lighter text-text-on-dark">
                            <strong>1. Sổ đăng ký chip RFID:</strong> "Chip #A3 là chip dự phòng giao cho người phụ trách hậu cần và mua sắm hằng ngày."
                          </div>
                          <div className="p-2 bg-[#0d0d0d] rounded border border-primary-lighter text-text-on-dark">
                            <strong>2. Chú thích tài chính Q8:</strong> "các khoản chi phát sinh được duyệt qua quy trình mua sắm nội bộ do Thư ký riêng phụ trách."
                          </div>
                        </div>
                        <div className="bg-accent/10 border border-accent/20 p-2 rounded text-center text-accent font-serif font-bold text-xs">
                          Kết luận: Thư ký riêng (Lích) là người giữ chip #A3!
                        </div>
                      </div>
                    )}

                    {revealSteps[currentStep].targetFocus === 'chart3' && (
                      <div className="scale-95 origin-top transition-transform">
                        <InteractiveFinancialBarChart />
                        <div className="text-center text-[10px] text-accent mt-2 font-mono">
                          🔍 Chênh lệch chi tiêu phình to 8 quý (gần 900 triệu) lộ tẩy khi ông Snakes đặt lịch kiểm toán độc lập sáng Thứ Hai
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Progress and control buttons */}
              <div className="flex justify-between items-center pt-4 border-t border-primary-lighter/40 mt-6">
                <span className="text-xs text-text-muted">
                  Bấm Tiếp theo để xem diễn tiến chuỗi logic phá án
                </span>
                <button
                  onClick={handleNext}
                  className="flex items-center gap-1 bg-accent hover:bg-[#bfaeff] text-primary font-bold px-6 py-2.5 rounded-lg text-xs uppercase tracking-wider shadow-md transition-all active:scale-95 cursor-pointer"
                >
                  {currentStep === revealSteps.length - 1 ? 'Xem Phán Quyết Cuối Cùng' : 'Tiếp theo'} <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            /* PHASE 3: FINAL DRAMATIC SUSPECT REVEAL REPORT */
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className="bg-[#0d0d0d] border-2 border-accent rounded-2xl shadow-2xl p-6 md:p-8 text-center relative overflow-hidden">
                {/* Gold glowing frame element */}
                <div className="absolute inset-0 border border-accent/20 rounded-2xl pointer-events-none scale-98"></div>
                <div className="absolute top-0 left-0 w-full h-1.5 bg-accent"></div>

                <div className="mb-4">
                  <span className="text-xs font-mono tracking-widest uppercase bg-accent/20 border border-accent/40 text-accent px-4 py-1.5 rounded-full inline-block animate-pulse">
                    🚨 KHÉP LẠI CHUYÊN ÁN SINOFA 🚨
                  </span>
                </div>

                <h3 className="font-serif text-3xl md:text-5xl font-extrabold text-accent leading-tight tracking-tight mt-4">
                  Thủ phạm duy nhất: Lích
                </h3>
                <h4 className="font-serif text-lg md:text-xl text-text-on-dark font-semibold mt-1">
                  Chức vụ: Thư ký riêng của Chủ tịch Snakes
                </h4>

                {/* Dossier box */}
                <div className="bg-primary/60 border border-primary-lighter rounded-xl p-5 md:p-6 text-left max-w-2xl mx-auto mt-6 space-y-4 text-xs md:text-sm font-sans leading-relaxed shadow-inner">
                  <div className="border-l-4 border-accent pl-4 space-y-2">
                    <strong className="text-accent text-xs uppercase tracking-wider font-serif">💼 Bản chất hành vi tội lỗi:</strong>
                    <p className="text-text-on-dark font-sans">
                      Lích đóng vai trò là thư ký riêng của ông Snakes, trực tiếp phụ trách mảng phê duyệt các khoản chi mua sắm hằng ngày phát sinh tại villa. Suốt 8 quý vừa qua, cô đã tận dụng kẽ hở quy trình để rút ruột ngân sách, biển thủ thâm hụt lũy kế tổng cộng gần <strong>900 triệu VND</strong>. Số tiền thâm hụt khổng lồ này chính là nguyên nhân trực tiếp khiến villa cạn dòng tiền, dẫn đến nợ lương 3 tháng của đầu bếp La Chô.
                    </p>
                  </div>

                  <div className="border-l-4 border-accent pl-4 space-y-2">
                    <strong className="text-accent text-xs uppercase tracking-wider font-serif">⌛ Tại sao cô hành sự đêm đó?</strong>
                    <p className="text-text-on-dark font-sans">
                      Khi ông Snakes đột ngột tuyển người ngoài phụ trách quản lý vận hành từ 3 tuần trước (thay thế vị trí cô hằng mong ước) để tiến hành nhận bàn giao công việc chi tiêu, Lích biết cô sắp bị lộ. Sự hoảng loạn đẩy lên đỉnh điểm khi ông Snakes bất ngờ đặt lịch làm việc riêng với <strong>Đơn vị kiểm toán độc lập vào Sáng thứ Hai</strong> tới (chưa đầy 36 giờ sau tiệc). Biết mình sẽ phải đi tù khi sổ sách bị rà quét, cô quyết định giết ông Snakes để trì hoãn cuộc kiểm toán vĩnh viễn.
                    </p>
                  </div>

                  <div className="border-l-4 border-red-400 pl-4 space-y-2">
                    <strong className="text-red-400 text-xs uppercase tracking-wider font-serif">🔑 Thủ đoạn tinh vi:</strong>
                    <p className="text-text-on-dark font-sans">
                      Cô đã lên kế hoạch từ trước bằng cách báo mất thẻ chip dự phòng <strong>#A3</strong> cách đây 2 tuần để tạo vỏ bọc vô can, nhưng cố tình không hủy quyền nó trên hệ thống trung tâm. Vào lúc <strong>22:17</strong> tối thứ Bảy, chờ sau khi đầu bếp La Chô khóa bar và toàn bộ biệt thự chìm vào im lặng, cô dùng chính chiếc thẻ chip #A3 này đột nhập vào quầy bar trống trải, bỏ độc chất hóa học phát tác chậm vào chai whisky riêng của ông Snakes, dọn dẹp hiện trường rồi lén quay về phòng ngủ riêng.
                    </p>
                  </div>
                </div>

                {/* USER VOTE SCORECARD */}
                <div className="mt-8 border-t border-primary-lighter/40 pt-6 max-w-md mx-auto space-y-4 font-sans">
                  <h5 className="font-serif font-bold text-accent text-sm uppercase tracking-wider">
                    📊 KẾT QUẢ BÌNH CHỌN CỦA BẠN
                  </h5>

                  <div className="flex justify-center">
                    {/* Suspect accuracy */}
                    <div className={`p-5 rounded-xl border flex flex-col items-center justify-center w-full max-w-sm ${
                      isSuspectCorrect 
                        ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-400' 
                        : 'bg-red-950/40 border-red-500/40 text-red-400'
                    }`}>
                      {isSuspectCorrect ? <ThumbsUp className="w-10 h-10 mb-2" /> : <ThumbsDown className="w-10 h-10 mb-2" />}
                      <span className="text-[10px] text-text-muted uppercase tracking-wider">Kết tội hung thủ</span>
                      <div className="text-sm font-serif font-bold mt-1 text-text-on-dark">
                        Bạn chọn: <strong className={isSuspectCorrect ? 'text-emerald-400' : 'text-red-400'}>{userSelectedSuspect?.name.split(' (')[0] || 'Chưa rõ'}</strong>
                      </div>
                      <div className="text-[11px] text-text-muted mt-1.5 font-sans">
                        Đáp án: <strong className="text-emerald-400">Lích (Thư ký riêng)</strong>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Proceed to Debrief button */}
                <div className="mt-8 pt-6 border-t border-primary-lighter/40 flex justify-center">
                  <button
                    onClick={onAdvanceToDebrief}
                    className="flex items-center gap-2 bg-accent hover:bg-[#bfaeff] text-primary font-bold px-8 py-3 rounded-xl text-xs uppercase tracking-widest shadow-lg transition-all active:scale-95 cursor-pointer"
                  >
                    Xem Debrief & Bài học Data Literacy &rarr;
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
}
