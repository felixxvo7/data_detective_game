/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, ShieldAlert, Clock, BookOpen, ChevronRight, ChevronLeft } from 'lucide-react';

interface BriefingScreenProps {
  onStartInvestigation: () => void;
}

export default function BriefingScreen({ onStartInvestigation }: BriefingScreenProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      title: '1. Hiện trường & Nạn nhân',
      icon: <Eye className="w-8 h-8 text-accent" />,
      content: (
        <div className="space-y-4">
          <p className="text-sm md:text-base text-text-on-dark leading-relaxed font-sans">
            Tối thứ Bảy, <strong className="text-accent font-serif">Villa Sinofa</strong> rực rỡ ánh đèn kỷ niệm ngày thành lập công ty. Nhưng sáng Chủ Nhật hôm sau, sảnh biệt thự bao trùm trong không khí tang tóc: ông <strong className="text-accent font-serif">Snakes, Chủ tịch HĐQT</strong>, được phát hiện đã tử vong ngay trong phòng ngủ riêng.
          </p>
          <div className="bg-primary/60 border border-primary-lighter rounded-lg p-4 space-y-2 font-mono text-xs">
            <div className="flex justify-between border-b border-primary-lighter/40 pb-1">
              <span className="text-text-muted">NẠN NHÂN:</span>
              <span className="text-accent font-serif font-bold">Ông Snakes (Chủ tịch HĐQT)</span>
            </div>
            <div className="flex justify-between border-b border-primary-lighter/40 pb-1">
              <span className="text-text-muted">ĐỊA ĐIỂM:</span>
              <span>Phòng ngủ khóa trong, Villa Sinofa</span>
            </div>
            <div className="flex justify-between border-b border-primary-lighter/40 pb-1">
              <span className="text-text-muted">NGUYÊN NHÂN:</span>
              <span className="text-red-400 font-bold">Ngộ độc chất hóa học cấp tính</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">THỜI GIAN CHẾT:</span>
              <span>Khoảng 23:00 thứ Bảy đến 00:30 Chủ Nhật</span>
            </div>
          </div>
          <p className="text-xs text-text-muted leading-relaxed italic">
            *Pháp y kết luận: Chất độc không màu, không mùi vị, phát tác chậm trong khoảng từ 30 đến 60 phút kể từ khi đi vào cơ thể qua đường tiêu hóa.
          </p>
        </div>
      )
    },
    {
      title: '2. Chai rượu Whisky & Khóa RFID',
      icon: <ShieldAlert className="w-8 h-8 text-accent" />,
      content: (
        <div className="space-y-4">
          <p className="text-sm md:text-base text-text-on-dark leading-relaxed font-sans">
            Các đặc vụ pháp y đã cô lập được nguồn độc duy nhất nằm trong <strong className="text-accent font-serif">chai rượu Whisky riêng</strong> của ông Snakes đặt tại quầy bar chính.
          </p>
          <div className="space-y-3">
            <div className="flex gap-3 items-start bg-primary-light/60 p-3 rounded-lg border border-primary-lighter">
              <div className="bg-primary px-2.5 py-1 rounded text-[11px] font-mono text-accent font-bold mt-0.5">20:00</div>
              <div className="text-xs leading-relaxed text-text-on-dark">
                Chai whisky được mang ra phục vụ khách suốt tiệc sảnh chính. Khu bar mở cửa tự do cho tất cả khách tham gia.
              </div>
            </div>
            <div className="flex gap-3 items-start bg-primary-light/60 p-3 rounded-lg border border-primary-lighter">
              <div className="bg-primary px-2.5 py-1 rounded text-[11px] font-mono text-accent font-bold mt-0.5">22:00</div>
              <div className="text-xs leading-relaxed text-text-on-dark">
                Đầu bếp La Chô dọn quầy rượu và quẹt thẻ kích hoạt <strong className="text-accent">khóa từ RFID</strong> khu bar. Sau giờ này, chỉ chip hợp lệ mới mở được cửa sảnh bar.
              </div>
            </div>
            <div className="flex gap-3 items-start bg-primary-light/60 p-3 rounded-lg border border-primary-lighter">
              <div className="bg-primary px-2.5 py-1 rounded text-[11px] font-mono text-accent font-bold mt-0.5">22:32</div>
              <div className="text-xs leading-relaxed text-text-on-dark">
                Ông Snakes có thói quen uống ly nightcap trước khi ngủ. Ông quẹt chip cá nhân #A0 mở bar tự rót, đem ly lên phòng rồi khóa trái cửa phòng ngủ.
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: '3. Quy tắc điều tra',
      icon: <Clock className="w-8 h-8 text-accent" />,
      content: (
        <div className="space-y-5">
          <p className="text-sm md:text-base text-text-on-dark leading-relaxed font-sans">
            Tất cả thành viên trong nhóm điều tra đều nhìn thấy chung một cơ sở dữ liệu số hóa của vụ án. Hãy đồng lòng tìm ra sự thật!
          </p>
          <div className="space-y-3 pl-2">
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
              <span className="text-xs md:text-sm text-text-on-dark font-sans">
                Thời gian điều tra tối đa là <strong className="text-accent">20 phút</strong> đếm ngược.
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
              <span className="text-xs md:text-sm text-text-on-dark font-sans">
                Sổ đăng ký chip RFID bản giấy <strong className="text-accent">bị khóa</strong> và sẽ tự động mở ở phút thứ 10.
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
              <span className="text-xs md:text-sm text-text-on-dark font-sans">
                Chỉ có <strong className="text-accent font-serif">duy nhất một thủ phạm thực sự</strong>. Loại trừ bằng dữ liệu chéo!
              </span>
            </div>
          </div>
          <div className="border border-accent/30 bg-accent/5 p-3 rounded-lg flex items-center gap-2">
            <span className="text-accent text-sm">💡</span>
            <p className="text-[11px] text-text-muted leading-relaxed">
              Lời khuyên: Đối chiếu lời khai nhân chứng với cảm biến hồng ngoại và thời gian sáp nhập kiểm toán để giải oan cho người vô tội.
            </p>
          </div>
        </div>
      )
    }
  ];

  const handleNext = () => {
    if (activeSlide < slides.length - 1) {
      setActiveSlide(prev => prev + 1);
    } else {
      onStartInvestigation();
    }
  };

  const handlePrev = () => {
    if (activeSlide > 0) {
      setActiveSlide(prev => prev - 1);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 flex flex-col justify-center min-h-[80vh]">
      {/* Title block */}
      <div className="text-center mb-8">
        <span className="text-xs font-mono uppercase tracking-widest text-accent px-3 py-1 bg-primary-light border border-accent/20 rounded-full">
          HỒ SƠ MẬT SỐ #2026-v6
        </span>
        <h1 className="text-2xl md:text-4xl font-serif font-bold text-text-on-dark mt-3 leading-tight tracking-tight">
          Vụ án cuối tuần tại Villa Sinofa
        </h1>
        <p className="text-xs md:text-sm text-text-muted mt-2 font-serif italic">
          Báo cáo tóm tắt bối cảnh và hiện trường án mạng
        </p>
      </div>

      {/* Main folder container */}
      <div className="relative bg-[#0d0d0d] border border-accent/20 rounded-2xl shadow-2xl p-6 md:p-8 overflow-hidden">
        {/* Tab-like indicator header */}
        <div className="flex border-b border-primary-lighter pb-4 mb-6 gap-2">
          {slides.map((slide, i) => (
            <button
              key={i}
              onClick={() => setActiveSlide(i)}
              className={`flex-1 text-center py-2 px-1 text-xs font-medium rounded-md transition-all duration-300 ${
                activeSlide === i
                  ? 'bg-primary-light border border-accent/40 text-accent font-semibold shadow-inner'
                  : 'text-text-muted hover:text-text-on-dark'
              }`}
            >
              <span className="hidden sm:inline">{slide.title}</span>
              <span className="sm:hidden">{i + 1}</span>
            </button>
          ))}
        </div>

        {/* Dynamic content view with transitions */}
        <div className="min-h-[260px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-primary rounded-lg border border-primary-lighter">
                  {slides[activeSlide].icon}
                </div>
                <h3 className="text-lg md:text-xl font-serif font-bold text-accent">
                  {slides[activeSlide].title}
                </h3>
              </div>
              <div>{slides[activeSlide].content}</div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8 pt-4 border-t border-primary-lighter/40">
            {/* Pagination dots */}
            <div className="flex gap-1.5">
              {slides.map((_, i) => (
                <span
                  key={i}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    activeSlide === i ? 'bg-accent w-5' : 'bg-primary-lighter'
                  }`}
                ></span>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex gap-2">
              {activeSlide > 0 && (
                <button
                  onClick={handlePrev}
                  className="flex items-center gap-1 text-xs md:text-sm px-4 py-2 bg-primary-light border border-primary-lighter rounded-lg text-text-on-dark hover:bg-primary-lighter transition"
                >
                  <ChevronLeft className="w-4 h-4" /> Quay lại
                </button>
              )}
              <button
                onClick={handleNext}
                className="flex items-center gap-1.5 text-xs md:text-sm px-5 py-2.5 bg-accent text-primary font-bold hover:bg-[#bfaeff] rounded-lg shadow-md transition-all active:scale-95"
              >
                {activeSlide === slides.length - 1 ? (
                  <>
                    <BookOpen className="w-4 h-4" /> Bắt đầu điều tra
                  </>
                ) : (
                  <>
                    Tiếp theo <ChevronRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
