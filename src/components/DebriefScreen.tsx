/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { RefreshCw, BookOpen, HelpCircle, Check, Award, ChevronDown } from 'lucide-react';
import { debriefCards } from '../data';

interface DebriefScreenProps {
  onRestartGame: () => void;
}

export default function DebriefScreen({ onRestartGame }: DebriefScreenProps) {
  // Track which cards are flipped (array of IDs)
  const [flippedCards, setFlippedCards] = useState<string[]>([]);

  const handleCardClick = (id: string) => {
    setFlippedCards((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleFlipAll = () => {
    if (flippedCards.length === debriefCards.length) {
      setFlippedCards([]);
    } else {
      setFlippedCards(debriefCards.map((c) => c.id));
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-12">
      {/* Introduction Block */}
      <div className="text-center space-y-3">
        <span className="text-xs font-mono uppercase tracking-widest text-accent px-3 py-1 bg-primary-light border border-accent/20 rounded-full">
          DEBRIEF & BÀI HỌC THỰC TIỄN
        </span>
        <h2 className="text-2xl md:text-4xl font-serif font-bold text-text-on-dark">
          Giải mã 6 người vô tội & Bẫy nhiễu dữ liệu
        </h2>
        <p className="text-xs md:text-sm text-text-muted max-w-xl mx-auto leading-relaxed font-serif italic">
          Trong khoa học dữ liệu, việc giải oan cho người vô tội bằng dữ liệu kiểm chứng chéo cũng quan trọng tương tự như việc bắt hung thủ. Bấm vào từng hồ sơ để khám phá bài học!
        </p>

        <div className="pt-2">
          <button
            onClick={handleFlipAll}
            className="text-xs px-3 py-1.5 bg-primary-light border border-primary-lighter hover:border-accent/40 rounded text-accent transition font-mono"
          >
            {flippedCards.length === debriefCards.length ? '🔄 Lật úp tất cả' : '👁️ Lật mở tất cả hồ sơ'}
          </button>
        </div>
      </div>

      {/* Grid of 7 Flip Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {debriefCards.map((card) => {
          const isFlipped = flippedCards.includes(card.id);
          const isTrap = card.isBankTrap;

          return (
            <div
              key={card.id}
              onClick={() => handleCardClick(card.id)}
              className="h-[340px] perspective-1000 cursor-pointer group"
            >
              <div
                className={`w-full h-full duration-500 transform-style-3d relative transition-transform ${
                  isFlipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* CARD FRONT SIDE (RED/ALERT VIBES FOR ACCUSATION) */}
                <div className="absolute inset-0 w-full h-full backface-hidden bg-primary-light/50 border border-primary-lighter/80 rounded-2xl p-5 flex flex-col justify-between shadow-lg">
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <span className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded border ${
                        isTrap 
                          ? 'bg-amber-950/40 border-amber-800 text-amber-400' 
                          : 'bg-red-950/40 border-red-900 text-red-400'
                      }`}>
                        {isTrap ? 'DỮ LIỆU NHIỄU' : 'NGHI PHẠM VÔ TỘI'}
                      </span>
                      <span className="text-text-muted text-[11px] font-mono">Front 🗂️</span>
                    </div>

                    <div>
                      <h4 className="font-serif text-base font-bold text-text-on-dark group-hover:text-accent transition">
                        {card.name.split(' (')[0]}
                      </h4>
                      <p className="text-[10px] text-text-muted font-sans uppercase tracking-wider mt-0.5">
                        {card.title}
                      </p>
                    </div>

                    <div className="space-y-1.5 pt-2">
                      <span className="text-[10px] text-red-400 font-serif font-bold uppercase tracking-wider block">
                        🤔 Vì sao đáng nghi?
                      </span>
                      <p className="text-xs text-text-on-dark leading-relaxed font-sans line-clamp-6">
                        {card.suspiciousWhy}
                      </p>
                    </div>
                  </div>

                  <div className="text-center pt-2 border-t border-primary-lighter/30 text-[10px] text-accent font-mono flex items-center justify-center gap-1">
                    Bấm để giải oan &rarr;
                  </div>
                </div>

                {/* CARD BACK SIDE (GREEN/QUIET SAGE FOR EXONERATION) */}
                <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 bg-[#0d0d0d] border border-emerald-500/40 rounded-2xl p-5 flex flex-col justify-between shadow-xl">
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <span className="text-[9px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-800 text-emerald-400 font-bold">
                        {isTrap ? 'GIẢI MÃ NHIỄU' : 'ĐÃ ĐƯỢC GIẢI OAN'}
                      </span>
                      <span className="text-accent text-[11px] font-mono">Back 📜</span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] text-emerald-400 font-serif font-bold uppercase tracking-wider block">
                        🛡️ Giải oan bởi dữ liệu:
                      </span>
                      <p className="text-[11px] text-[#e0e0e0] leading-relaxed font-sans line-clamp-5">
                        {card.exoneratedBy}
                      </p>
                    </div>

                    <div className="bg-[#050505] border border-primary-lighter p-2.5 rounded-lg space-y-1">
                      <span className="text-[9px] text-accent font-serif font-bold uppercase tracking-wider block flex items-center gap-1">
                        <BookOpen className="w-3 h-3" /> Bài học dữ liệu:
                      </span>
                      <p className="text-[10px] text-text-on-dark leading-normal font-sans">
                        {card.dataLesson}
                      </p>
                    </div>
                  </div>

                  <div className="text-center pt-1 border-t border-primary-lighter/30 text-[9px] text-text-muted font-mono">
                    Bấm để lật úp &larr;
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* COMPREHENSIVE TEXT QUOTE SUMMARY (FR7 / Section 4.7) */}
      <div className="bg-[#0d0d0d] border border-accent/20 rounded-2xl p-6 md:p-8 text-center max-w-3xl mx-auto space-y-6 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 left-0 w-full h-1 bg-accent"></div>
        
        <h4 className="font-serif text-lg md:text-xl font-bold text-accent">
          🔑 Kim chỉ nam tư duy Đọc - Hiểu dữ liệu (Data Literacy)
        </h4>

        {/* The specific Viet blockquote from section 4.7 */}
        <blockquote className="text-sm md:text-lg text-text-on-dark font-serif italic leading-relaxed max-w-2xl mx-auto py-2 border-y border-primary-lighter/40 px-4">
          "Chai sạch lúc nào nằm ở lời khai. <br />
          Bar khóa lúc nào nằm ở RFID. <br />
          Ai vào sau đó nằm ở cảm biến. <br />
          Chip của ai nằm ở sổ giấy. <br />
          Vì sao nằm ở biểu đồ tài chính. <br />
          Năm nguồn, không nguồn nào đủ một mình. Dữ liệu công ty của bạn cũng vậy."
        </blockquote>

        <p className="text-xs text-text-muted max-w-lg mx-auto leading-relaxed font-sans">
          Một chuyên gia phân tích dữ liệu giỏi không đưa ra kết luận vội vã chỉ dựa vào một biểu đồ đơn lẻ. Sức mạnh thực sự nằm ở năng lực <strong>đối chiếu chéo dữ liệu</strong> từ nhiều nguồn rời rạc để cấu thành một bức tranh chân thực nhất.
        </p>
      </div>

      {/* RESTART GAME BUTTON (FR10) */}
      <div className="flex justify-center pt-4">
        <button
          onClick={onRestartGame}
          className="flex items-center gap-2 bg-accent hover:bg-[#bfaeff] text-primary font-bold px-8 py-3.5 rounded-xl text-xs uppercase tracking-widest shadow-lg transition active:scale-95 cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" /> Chơi lại từ đầu (Reset Game)
        </button>
      </div>
    </div>
  );
}
