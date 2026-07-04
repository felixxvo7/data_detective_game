/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Clock, 
  MapPin, 
  Users, 
  Database, 
  BarChart3, 
  Lock, 
  Unlock, 
  FileText, 
  AlertTriangle, 
  X, 
  CheckCircle,
  FileBadge,
  ChevronRight,
  Info
} from 'lucide-react';
import { suspects, statementsData, rfidLogs, timelineEvents, chipRegistrations, rfidCaption, statementCaption } from '../data';
import { Suspect, GamePhase } from '../types';
import { 
  InteractiveBarSensorChart, 
  InteractiveGanttChart, 
  InteractiveFinancialBarChart, 
  InteractiveGardenSensorChart 
} from './CustomCharts';

interface InvestigationScreenProps {
  remainingTime: number; // in seconds
  isLockedDocUnlocked: boolean;
  setLockedDocUnlocked: (unlocked: boolean) => void;
  onGoToVote: () => void;
}

// Custom Abstract Geometric SVG Avatars to give that polished high-end detective vibe
function SuspectAvatar({ seed, className = "w-16 h-16" }: { seed: string, className?: string }) {
  // Generates different stylized abstract geometric silhouettes based on seed
  let primaryColor = "#a38cf4"; // Lavender Accent
  let shapePath = "";
  let accentCircle = null;

  if (seed === 'nguyen_cfo') {
    primaryColor = "#0ea5e9"; // Cyan CFO style
    shapePath = "M32 16 L48 48 L16 48 Z M24 24 h16 v2 h-16 z";
    accentCircle = <circle cx="32" cy="18" r="4" fill="#a38cf4" />;
  } else if (seed === 'lich_secretary') {
    primaryColor = "#ec4899"; // Pinkish Lích style
    shapePath = "M32 10 A16 16 0 0 1 48 26 L42 48 H22 L16 26 A16 16 0 0 1 32 10 Z";
    accentCircle = <line x1="22" y1="36" x2="42" y2="36" stroke="#ffffff" strokeWidth="2" />;
  } else if (seed === 'tu_tech') {
    primaryColor = "#10b981"; // Green Tú style
    shapePath = "M20 16 H44 V40 H20 Z M26 22 H38 V34 H26 Z";
    accentCircle = <rect x="29" y="25" width="6" height="6" fill="#a38cf4" />;
  } else if (seed === 'thunguyen_wife') {
    primaryColor = "#8b5cf6"; // Purple Thư Nguyễn style
    shapePath = "M32 14 C42 14 46 22 46 32 C46 44 38 48 32 48 C26 48 18 44 18 32 C18 22 22 14 32 14 Z";
    accentCircle = <circle cx="32" cy="24" r="6" fill="none" stroke="#a38cf4" strokeWidth="1.5" />;
  } else if (seed === 'thuvo_daughter') {
    primaryColor = "#f43f5e"; // Red Thư Võ style
    shapePath = "M32 12 L46 32 L32 48 L18 32 Z";
    accentCircle = <circle cx="32" cy="32" r="3" fill="#ffffff" />;
  } else if (seed === 'lacho_chef') {
    primaryColor = "#f59e0b"; // Orange La Chô style
    shapePath = "M22 18 C22 12 42 12 42 18 L46 48 H18 Z";
    accentCircle = <rect x="28" y="10" width="8" height="6" rx="2" fill="#ffffff" />;
  } else if (seed === 'tra_lawyer') {
    primaryColor = "#6366f1"; // Indigo Trà style
    shapePath = "M20 48 L32 12 L44 48 Z";
    accentCircle = <polygon points="32,24 36,32 28,32" fill="#a38cf4" />;
  }

  return (
    <div className={`${className} bg-primary rounded-full border border-primary-lighter overflow-hidden relative flex items-center justify-center shadow-inner`}>
      <svg viewBox="0 0 64 64" className="w-full h-full p-2">
        {/* Background mesh */}
        <circle cx="32" cy="32" r="28" fill="#0d0d0d" fillOpacity="0.8" stroke="#1a1a1a" strokeWidth="0.5" />
        <path d="M12 32 H52 M32 12 V52" stroke="#1a1a1a" strokeWidth="0.5" strokeDasharray="2 2" />
        {/* Styled Silhouette shape */}
        <path d={shapePath} fill={primaryColor} fillOpacity="0.4" stroke={primaryColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        {accentCircle}
      </svg>
    </div>
  );
}

export default function InvestigationScreen({
  remainingTime,
  isLockedDocUnlocked,
  setLockedDocUnlocked,
  onGoToVote
}: InvestigationScreenProps) {
  const [activeTab, setActiveTab] = useState<'case' | 'suspects' | 'data' | 'charts'>('case');
  const [selectedSuspect, setSelectedSuspect] = useState<Suspect | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Check and unlock locked doc when remaining time drops below 10:00 (600 seconds)
  useEffect(() => {
    if (remainingTime <= 600 && !isLockedDocUnlocked) {
      setLockedDocUnlocked(true);
      setToastMessage('🔓 TÀI LIỆU MỚI: Sổ đăng ký chip RFID đã được gửi về và giải mã thành công! Hãy vào tab Dữ liệu để xem.');
    }
  }, [remainingTime, isLockedDocUnlocked, setLockedDocUnlocked]);

  // Format time (MM:SS)
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainingSecs.toString().padStart(2, '0')}`;
  };

  // Helper to retrieve dynamially the statement from statementsData for FR9
  const getDynamicStatement = (suspectName: string) => {
    const found = statementsData.find(s => s.name === suspectName || s.name.includes(suspectName.split(' (')[0]));
    if (found) {
      return {
        t1: found.timeframe1,
        t2: found.timeframe2,
        t3: found.timeframe3,
        conf: found.confirmations
      };
    }
    return null;
  };

  return (
    <div className="max-w-6xl mx-auto px-4 pb-16">
      {/* PERSISTENT HEADER WITH TIMER (FR3) */}
      <div className="sticky top-0 z-30 bg-primary/95 border-b border-primary-lighter py-3 mb-6 backdrop-blur-md flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-1.5 bg-primary-light border border-accent/20 rounded-lg">
            <span className="text-sm font-serif font-bold text-accent">VỤ ÁN SINOFA</span>
          </div>
          <span className="text-xs text-text-muted hidden sm:inline">Phân tích chéo dữ liệu để loại bỏ nghi phạm</span>
        </div>

        <div className="flex items-center gap-4">
          {/* Timer element */}
          <div className="flex items-center gap-2 bg-primary-light/80 border border-accent/30 px-3.5 py-1.5 rounded-full shadow-inner animate-pulse">
            <Clock className="w-4 h-4 text-accent" />
            <span className="font-mono font-bold text-accent tracking-widest text-sm md:text-base">
              {formatTime(remainingTime)}
            </span>
            {remainingTime <= 0 && (
              <span className="text-[10px] text-red-400 uppercase font-bold animate-bounce">(Hết giờ)</span>
            )}
          </div>

          {/* Go to Vote action button */}
          <button
            onClick={onGoToVote}
            className="flex items-center gap-1 bg-accent hover:bg-[#bfaeff] text-primary font-bold px-4 py-1.5 rounded-lg text-xs transition duration-200 shadow-md active:scale-95"
          >
            Đi đến Vote <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* UNLOCKED SYSTEM TOAST NOTIFICATION */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-[#0d0d0d] border border-[#a38cf4]/40 p-4 rounded-xl mb-6 flex items-start gap-3 shadow-xl relative"
          >
            <div className="p-1 bg-[#a38cf4]/10 border border-[#a38cf4]/30 rounded text-accent">
              <Unlock className="w-5 h-5" />
            </div>
            <div className="flex-1 pr-6">
              <h5 className="font-serif font-bold text-accent text-sm">THÔNG BÁO TỪ QUẢN GIA</h5>
              <p className="text-xs text-text-on-dark mt-1 leading-relaxed">{toastMessage}</p>
            </div>
            <button 
              onClick={() => setToastMessage(null)}
              className="absolute top-2 right-2 text-text-muted hover:text-text-on-dark"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WORKSPACE TAB CONTROLLER */}
      <div className="flex border-b border-primary-lighter/40 mb-6 gap-1 md:gap-2 overflow-x-auto pb-1 scrollbar-none">
        <button
          onClick={() => setActiveTab('case')}
          className={`flex items-center gap-1.5 py-2.5 px-4 rounded-t-lg text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
            activeTab === 'case'
              ? 'bg-primary-light border-t-2 border-accent text-accent'
              : 'text-text-muted hover:text-text-on-dark'
          }`}
        >
          <Info className="w-4 h-4" /> Tình trạng vụ án
        </button>
        <button
          onClick={() => setActiveTab('suspects')}
          className={`flex items-center gap-1.5 py-2.5 px-4 rounded-t-lg text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
            activeTab === 'suspects'
              ? 'bg-primary-light border-t-2 border-accent text-accent'
              : 'text-text-muted hover:text-text-on-dark'
          }`}
        >
          <Users className="w-4 h-4" /> Nghi phạm (7)
        </button>
        <button
          onClick={() => setActiveTab('data')}
          className={`flex items-center gap-1.5 py-2.5 px-4 rounded-t-lg text-xs font-semibold whitespace-nowrap transition-all duration-200 relative ${
            activeTab === 'data'
              ? 'bg-primary-light border-t-2 border-accent text-accent'
              : 'text-text-muted hover:text-text-on-dark'
          }`}
        >
          <Database className="w-4 h-4" /> Dữ liệu & Văn bản
          {isLockedDocUnlocked && (
            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent"></span>
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('charts')}
          className={`flex items-center gap-1.5 py-2.5 px-4 rounded-t-lg text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
            activeTab === 'charts'
              ? 'bg-primary-light border-t-2 border-accent text-accent'
              : 'text-text-muted hover:text-text-on-dark'
          }`}
        >
          <BarChart3 className="w-4 h-4" /> Biểu đồ tương tác
        </button>
      </div>

      {/* TAB CONTENT PANELS */}
      <div className="min-h-[500px]">
        {/* TAB 1: CASE STATUS (FR14) */}
        {activeTab === 'case' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="bg-primary-light/30 border border-primary-lighter rounded-xl p-5 md:p-6 backdrop-blur-sm">
              <h3 className="font-serif text-xl font-bold text-accent mb-4 flex items-center gap-2">
                📂 Tình trạng vụ án hiện tại
              </h3>
              
              <div className="space-y-4">
                <div className="flex gap-4 items-start pb-4 border-b border-primary-lighter/30">
                  <span className="bg-primary px-3 py-1 text-accent font-mono text-xs rounded border border-primary-lighter">Dữ kiện 1</span>
                  <p className="text-sm text-text-on-dark leading-relaxed font-sans">
                    Độc chất hóa học được phát hiện duy nhất nằm bên trong <strong className="text-accent">chai rượu whisky riêng</strong> của ông Snakes đặt cố định tại quầy bar chính. Chai này đã được dùng liên tục để phục vụ khách suốt bữa tiệc từ lúc <strong className="text-accent font-mono">20:00</strong>.
                  </p>
                </div>

                <div className="flex gap-4 items-start pb-4 border-b border-primary-lighter/30">
                  <span className="bg-primary px-3 py-1 text-accent font-mono text-xs rounded border border-primary-lighter">Dữ kiện 2</span>
                  <p className="text-sm text-text-on-dark leading-relaxed font-sans">
                    Khu vực sảnh bar mở cửa tự do trong suốt buổi tiệc. Tuy nhiên, đúng vào <strong className="text-accent font-mono">22:00</strong>, Đầu bếp La Chô dọn dẹp quầy bar và kích hoạt <strong className="text-accent">chế độ khóa bằng thẻ từ RFID</strong>. Sau giờ này, chỉ chip được phân quyền hợp lệ mới mở được cửa.
                  </p>
                </div>

                <div className="flex gap-4 items-start pb-4 border-b border-primary-lighter/30">
                  <span className="bg-primary px-3 py-1 text-accent font-mono text-xs rounded border border-primary-lighter">Dữ kiện 3</span>
                  <p className="text-sm text-text-on-dark leading-relaxed font-sans">
                    Nạn nhân có thói quen tự mình xuống quầy bar lấy ly nightcap trước khi ngủ. Thiết bị ghi nhận chip cá nhân (#A0) của ông Snakes đã kích hoạt cửa mở khu bar vào lúc <strong className="text-accent font-mono">22:32</strong>. Ông rót rượu, mang lên phòng, rồi khóa cửa từ bên trong.
                  </p>
                </div>

                <div className="flex gap-4 items-start pb-4 border-b border-primary-lighter/30">
                  <span className="bg-primary px-3 py-1 text-accent font-mono text-xs rounded border border-primary-lighter">Dữ kiện 4</span>
                  <p className="text-sm text-text-on-dark leading-relaxed font-sans">
                    Báo cáo pháp y chỉ ra độc chất không màu, phát tác sau từ <strong className="text-accent">30 đến 60 phút</strong> kể từ khi uống. Cái chết của ông diễn ra trong khoảng thời gian từ <strong className="text-accent font-mono">23:00 đến 00:30</strong> đêm án mạng.
                  </p>
                </div>

                <div className="flex gap-4 items-start">
                  <span className="bg-primary px-3 py-1 text-accent font-mono text-xs rounded border border-primary-lighter">Dữ kiện 5</span>
                  <p className="text-sm text-text-on-dark leading-relaxed font-sans">
                    Tuyệt đối không có ai rời khỏi villa trong suốt đêm. Bảy người hiện diện tại hiện trường đều bị đưa vào diện tình nghi, mỗi người đều sở hữu một lý do riêng biệt liên quan đến nạn nhân.
                  </p>
                </div>
              </div>

              {/* Strict ceiling warning footnote (FR14) */}
              <div className="mt-8 border-t border-amber-500/30 pt-4 text-center">
                <p className="text-xs text-amber-500 font-mono tracking-wide">
                  ⚠️ ĐÂY LÀ TOÀN BỘ DỮ KIỆN ĐÃ XÁC NHẬN. MỌI SUY LUẬN THÊM PHẢI DỰA VÀO DỮ LIỆU VÀ BIỂU ĐỒ.
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 2: SUSPECT GRID */}
        {activeTab === 'suspects' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {suspects.map((s) => (
                <div
                  key={s.id}
                  onClick={() => setSelectedSuspect(s)}
                  className="bg-primary-light/40 border border-primary-lighter rounded-xl p-4 flex flex-col items-center text-center cursor-pointer hover:border-accent/60 hover:bg-primary-light/60 transition-all duration-200 shadow hover:shadow-accent/5 group"
                >
                  <SuspectAvatar seed={s.avatarSeed} className="w-16 h-16 mb-3 group-hover:scale-105 transition duration-200" />
                  <h4 className="font-serif text-sm font-bold text-text-on-dark group-hover:text-accent transition">
                    {s.name}
                  </h4>
                  <span className="text-[10px] uppercase tracking-wider text-text-muted mt-1 bg-primary px-2.5 py-0.5 rounded border border-primary-lighter">
                    {s.title}
                  </span>
                  <span className="text-[11px] text-accent mt-3 flex items-center gap-1 group-hover:underline">
                    Xem hồ sơ chi tiết &rarr;
                  </span>
                </div>
              ))}
            </div>

            {/* Suspect Detail Modal (FR9) */}
            <AnimatePresence>
              {selectedSuspect && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/90 backdrop-blur-sm">
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="relative bg-[#0d0d0d] border border-accent/20 rounded-2xl max-w-2xl w-full p-6 md:p-8 max-h-[90vh] overflow-y-auto shadow-2xl font-sans"
                  >
                    {/* Close button */}
                    <button
                      onClick={() => setSelectedSuspect(null)}
                      className="absolute top-4 right-4 p-1 rounded-full bg-primary-light hover:bg-primary-lighter text-text-muted hover:text-text-on-dark"
                    >
                      <X className="w-5 h-5" />
                    </button>

                    <div className="flex flex-col md:flex-row gap-6 items-start">
                      <SuspectAvatar seed={selectedSuspect.avatarSeed} className="w-20 h-20 md:w-24 md:h-24 flex-shrink-0 mx-auto" />
                      <div className="flex-1 w-full text-center md:text-left">
                        <h3 className="font-serif text-xl md:text-2xl font-bold text-accent">
                          {selectedSuspect.name}
                        </h3>
                        <span className="text-xs uppercase tracking-wider text-text-muted bg-primary px-3 py-1 rounded border border-primary-lighter inline-block mt-2">
                          Chức vụ: {selectedSuspect.title}
                        </span>
                      </div>
                    </div>

                    <div className="mt-6 space-y-4 text-xs md:text-sm border-t border-primary-lighter/40 pt-5">
                      <div className="bg-primary/50 p-4 rounded-lg border border-primary-lighter">
                        <h5 className="font-serif font-bold text-accent text-xs uppercase tracking-widest mb-1">
                          💔 Động cơ khả nghi:
                        </h5>
                        <p className="text-text-on-dark leading-relaxed font-sans">
                          {selectedSuspect.motivation}
                        </p>
                      </div>

                      <div className="bg-primary/50 p-4 rounded-lg border border-primary-lighter">
                        <h5 className="font-serif font-bold text-accent text-xs uppercase tracking-widest mb-1">
                          🕒 Cơ hội gây án:
                        </h5>
                        <p className="text-text-on-dark leading-relaxed font-sans">
                          {selectedSuspect.opportunity}
                        </p>
                      </div>

                      {/* Dynanically pulled statement from Bảng 1 (FR9) */}
                      <div className="bg-primary-light/50 p-4 rounded-lg border border-accent/25">
                        <h5 className="font-serif font-bold text-accent text-xs uppercase tracking-widest mb-2 flex items-center gap-1.5">
                          💬 Lời khai & Alibi (Xác thực chéo từ Bảng 1):
                        </h5>
                        {(() => {
                          const statementInfo = getDynamicStatement(selectedSuspect.name);
                          if (statementInfo) {
                            return (
                              <div className="space-y-3 font-sans text-xs">
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                  <div className="bg-primary/70 p-2 rounded">
                                    <span className="text-[10px] text-text-muted block">20:00 - 21:45</span>
                                    <span className="text-text-on-dark font-medium">{statementInfo.t1}</span>
                                  </div>
                                  <div className="bg-primary/70 p-2 rounded">
                                    <span className="text-[10px] text-text-muted block">21:45 - 22:00</span>
                                    <span className="text-text-on-dark font-medium">{statementInfo.t2}</span>
                                  </div>
                                  <div className="bg-primary/70 p-2 rounded">
                                    <span className="text-[10px] text-text-muted block">22:00 - 22:35</span>
                                    <span className="text-text-on-dark font-medium">{statementInfo.t3}</span>
                                  </div>
                                </div>
                                <div className="bg-primary/90 p-2.5 rounded border border-primary-lighter mt-1 leading-relaxed text-text-muted">
                                  <strong className="text-text-on-dark">Nguồn xác nhận:</strong> {statementInfo.conf}
                                </div>
                              </div>
                            );
                          }
                          return <p className="text-text-on-dark leading-relaxed italic">{selectedSuspect.statement}</p>;
                        })()}
                      </div>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* TAB 3: DATA TABLES & LOCKED RFID REGISTER */}
        {activeTab === 'data' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-8"
          >
            {/* TABLE 1: POSITION STATEMENT (Sophisticated Dark Styling) */}
            <div className="bg-[#0d0d0d] text-[#e0e0e0] border border-primary-lighter rounded-2xl p-4 md:p-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#a38cf4] opacity-5 rounded-full blur-2xl pointer-events-none"></div>
              <h4 className="font-serif text-lg font-bold text-accent mb-1 flex items-center gap-1.5 border-b border-primary-lighter pb-2">
                📋 BẢNG 1: BIÊN BẢN TẬP HỢP LỜI KHAI VÀ XÁC MINH VỊ TRÍ
              </h4>
              <p className="text-[11px] text-text-muted font-sans mb-4">Ghi nhận lời khai hành trình của từng người trong khung giờ tiệc và sau tiệc</p>

              <div className="overflow-x-auto">
                <table className="w-full text-left font-sans text-xs border-collapse min-w-[600px]">
                  <thead>
                    <tr className="bg-[#050505] text-accent border-b border-primary-lighter">
                      <th className="py-2.5 px-2 font-bold w-1/4">Họ và tên</th>
                      <th className="py-2.5 px-2 font-medium">Giờ tiệc (20:00-21:45)</th>
                      <th className="py-2.5 px-2 font-medium">Lúc toast (21:45-22:00)</th>
                      <th className="py-2.5 px-2 font-medium">Sau tiệc (22:00-22:35)</th>
                      <th className="py-2.5 px-2 font-medium">Nguồn xác nhận chéo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-primary-lighter/40">
                    {statementsData.map((row) => (
                      <tr key={row.name} className="hover:bg-[#111111]/40 transition-colors">
                        <td className="py-2.5 px-2 font-serif font-bold text-accent">{row.name}</td>
                        <td className="py-2.5 px-2 text-[11px] leading-tight text-text-on-dark">{row.timeframe1}</td>
                        <td className="py-2.5 px-2 text-[11px] leading-tight text-text-on-dark">{row.timeframe2}</td>
                        <td className="py-2.5 px-2 text-[11px] leading-tight font-medium text-text-on-dark">{row.timeframe3}</td>
                        <td className="py-2.5 px-2 text-[11px] leading-tight text-text-muted italic">{row.confirmations}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Serves loop caption in Table 1 */}
              <div className="mt-4 bg-[#111111] p-3 rounded-lg border border-primary-lighter flex gap-2 items-start text-xs text-text-muted leading-relaxed italic">
                <span className="text-base">📝</span>
                <p>{statementCaption}</p>
              </div>
            </div>

            {/* TABLE 2: RFID LOGS */}
            <div className="bg-[#0d0d0d] text-[#e0e0e0] border border-primary-lighter rounded-2xl p-4 md:p-6 shadow-xl relative overflow-hidden">
              <h4 className="font-serif text-lg font-bold text-accent mb-1 flex items-center gap-1.5 border-b border-primary-lighter pb-2">
                🔒 BẢNG 2: NHẬT KÝ RA VÀO CỬA TỰ ĐỘNG RFID
              </h4>
              <p className="text-[11px] text-text-muted font-sans mb-4">Nhật ký thâu tóm từ máy chủ an ninh trung tâm ghi nhận quẹt thẻ chip mở khóa</p>

              <div className="overflow-x-auto">
                <table className="w-full text-left font-mono text-xs border-collapse min-w-[500px]">
                  <thead>
                    <tr className="bg-[#050505] text-accent border-b border-primary-lighter">
                      <th className="py-2.5 px-3 font-bold">Mã Chip</th>
                      <th className="py-2.5 px-3 font-bold">Thời gian</th>
                      <th className="py-2.5 px-3 font-medium">Vị trí cửa</th>
                      <th className="py-2.5 px-3 font-medium">Ghi chú hệ thống</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-primary-lighter/40 font-medium">
                    {rfidLogs.map((log, i) => (
                      <tr 
                        key={i} 
                        className={`transition-colors ${
                          log.isUnregistered 
                            ? 'bg-red-950/20 hover:bg-red-950/30 border-l-4 border-red-500' 
                            : 'hover:bg-[#111111]/40'
                        }`}
                      >
                        <td className={`py-2.5 px-3 font-bold ${log.isUnregistered ? 'text-red-400' : 'text-accent'}`}>
                          {log.chip}
                        </td>
                        <td className="py-2.5 px-3 text-text-on-dark">{log.time}</td>
                        <td className="py-2.5 px-3 font-sans text-text-on-dark">{log.door}</td>
                        <td className={`py-2.5 px-3 font-sans text-[11px] leading-tight ${log.isUnregistered ? 'text-red-400 font-bold' : 'text-text-muted'}`}>
                          {log.note}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-4 bg-[#111111] p-3 rounded-lg border border-primary-lighter flex gap-2 items-start text-xs text-text-muted leading-relaxed">
                <span className="text-red-400 font-bold">⚠️</span>
                <p className="italic font-sans">{rfidCaption}</p>
              </div>
            </div>

            {/* TABLE 3: 30-DAY HISTORICAL TIMELINE */}
            <div className="bg-[#0d0d0d] text-[#e0e0e0] border border-primary-lighter rounded-2xl p-4 md:p-6 shadow-xl relative overflow-hidden">
              <h4 className="font-serif text-lg font-bold text-accent mb-1 flex items-center gap-1.5 border-b border-primary-lighter pb-2">
                📅 BẢNG 3: DÒNG THỜI GIAN 30 NGÀY TRƯỚC ÁN MẠNG
              </h4>
              <p className="text-[11px] text-text-muted font-sans mb-4">Các sự kiện liên quan thu thập từ lịch trình, hộp thư và hồ sơ giao dịch tại villa</p>

              <div className="space-y-2 font-sans text-xs">
                {timelineEvents.map((event, idx) => {
                  // highlight crucial items silently for readability
                  const isCritical = event.event.includes('kiểm toán') || event.event.includes('thất lạc') || event.event.includes('bàn giao');
                  return (
                    <div 
                      key={idx} 
                      className={`flex flex-col sm:flex-row p-2.5 rounded-lg border transition ${
                        isCritical 
                          ? 'bg-[#a38cf4]/5 border-[#a38cf4]/20' 
                          : 'bg-[#111111]/40 border-primary-lighter/60 hover:bg-[#111111]'
                      }`}
                    >
                      <div className="sm:w-1/4 font-mono font-bold text-accent flex items-center gap-1">
                        <span className="text-[10px] bg-[#050505] px-2 py-0.5 rounded text-accent border border-primary-lighter">
                          {event.timeframe}
                        </span>
                      </div>
                      <div className="sm:w-3/4 mt-1 sm:mt-0 text-[11px] leading-relaxed text-text-on-dark">
                        {event.event}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* LOCKED WORKSPACE DOCUMENT: SỔ ĐĂNG KÝ CHIP RFID */}
            <div className={`border rounded-2xl p-6 transition-all duration-300 shadow-2xl relative overflow-hidden ${
              isLockedDocUnlocked 
                ? 'bg-[#0d0d0d] border-emerald-500/50 text-[#e0e0e0]' 
                : 'bg-primary-light/10 border-primary-lighter/40 text-text-muted select-none'
            }`}>
              {/* Badge for newly unlocked document */}
              {isLockedDocUnlocked && (
                <div className="absolute top-4 right-4 bg-emerald-950/60 border border-emerald-800 text-emerald-400 font-mono text-[9px] font-bold px-2 py-1 rounded-full flex items-center gap-1 animate-pulse">
                  <FileBadge className="w-3.5 h-3.5" /> TÀI LIỆU MỚI (ĐÃ MỞ)
                </div>
              )}

              <div className="flex items-center gap-3 border-b pb-3 mb-4 border-primary-lighter">
                <div className={`p-2 rounded-lg border ${
                  isLockedDocUnlocked 
                    ? 'bg-emerald-950/40 border-emerald-800 text-emerald-400' 
                    : 'bg-primary border-primary-lighter text-text-muted'
                }`}>
                  {isLockedDocUnlocked ? <Unlock className="w-6 h-6" /> : <Lock className="w-6 h-6 animate-pulse" />}
                </div>
                <div>
                  <h4 className={`font-serif text-lg font-bold ${isLockedDocUnlocked ? 'text-accent' : 'text-text-muted'}`}>
                    SỔ ĐĂNG KÝ CHÍNH THỨC CÁC CHIP RFID (TÀI LIỆU KHÓA)
                  </h4>
                  <p className="text-[10px] font-sans">Văn bản do Quản gia giữ - Xác thực chủ thể được bàn giao từng mã chip cụ thể</p>
                </div>
              </div>

              {isLockedDocUnlocked ? (
                /* Unlocked representation */
                <div className="space-y-4 animate-fade-in font-sans">
                  <p className="text-xs text-text-muted leading-relaxed">
                    Sổ đăng ký bản cứng vừa được quản gia mang về và đối chiếu nhanh thông tin đăng ký:
                  </p>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse min-w-[500px]">
                      <thead>
                        <tr className="bg-[#050505] text-accent border-b border-primary-lighter">
                          <th className="py-2.5 px-3 font-bold w-1/5">Mã Chip</th>
                          <th className="py-2.5 px-3 font-bold w-2/5">Giao cho</th>
                          <th className="py-2.5 px-3 font-medium">Ghi chú của Quản gia</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-primary-lighter/40">
                        {chipRegistrations.map((reg) => (
                          <tr 
                            key={reg.chip} 
                            className={`transition-colors ${
                              reg.chip === '#A3' 
                                ? 'bg-red-950/20 font-semibold text-red-400 hover:bg-red-950/30' 
                                : 'hover:bg-[#111111]/40'
                            }`}
                          >
                            <td className="py-2.5 px-3 font-mono font-bold text-accent">{reg.chip}</td>
                            <td className="py-2.5 px-3 text-text-on-dark">{reg.owner}</td>
                            <td className="py-2.5 px-3 text-[11px] italic leading-tight text-text-muted">
                              {reg.note}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="bg-red-950/20 p-3 rounded-lg border border-red-900/40 text-[11px] text-red-300 flex gap-2 items-start leading-relaxed mt-2">
                    <span className="text-red-400 font-bold">⚠️ QUAN TRỌNG:</span>
                    <p>
                      Mã chip <strong className="text-red-400">#A3</strong> là chip dự phòng mở sảnh bar được giao phó chính thức cho <strong>"người phụ trách hậu cần và mua sắm hằng ngày của villa"</strong>. Chip đã báo mất 2 tuần trước nhưng chưa hủy quyền trên hệ thống. Sổ không in tên cá nhân của người giữ chức vụ. Hãy đối chiếu với <strong className="text-emerald-400 underline">Biểu đồ 3 (Chênh lệch ngân sách)</strong> để biết chức danh này do ai phụ trách!
                    </p>
                  </div>
                </div>
              ) : (
                /* Locked representation */
                <div className="py-8 text-center space-y-3">
                  <div className="flex justify-center">
                    <Clock className="w-10 h-10 text-accent/50 animate-spin" style={{ animationDuration: '4s' }} />
                  </div>
                  <h5 className="font-serif text-sm font-bold text-accent">ĐANG TRÊN ĐƯỜNG MANG VỀ VILLA...</h5>
                  <p className="text-xs text-text-muted max-w-md mx-auto leading-relaxed px-4">
                    Quản gia đang lái xe trong mưa bão mang Sổ đăng ký chip RFID bản cứng về biệt thự. Dự kiến giải mã và truyền thông tin thành công khi đồng hồ vụ án chạm mốc <strong className="text-accent">10:00</strong>.
                  </p>
                  <div className="inline-block px-4 py-2 bg-primary/40 border border-primary-lighter rounded-lg text-xs font-mono text-accent">
                    Thời gian chờ còn lại: {formatTime(remainingTime - 600 > 0 ? remainingTime - 600 : 0)}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* TAB 4: INTERACTIVE CHARTS */}
        {activeTab === 'charts' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-8"
          >
            <InteractiveBarSensorChart />
            <InteractiveGanttChart />
            <InteractiveFinancialBarChart />
            <InteractiveGardenSensorChart />
          </motion.div>
        )}
      </div>
    </div>
  );
}
