/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, HelpCircle, AlertCircle, Edit, FileCheck, Users } from 'lucide-react';
import { suspects } from '../data';
import { VoteData } from '../types';

interface VoteScreenProps {
  onSubmitVote: (vote: VoteData) => void;
  isVoteSubmitted: boolean;
  userVote: VoteData | null;
  onAdvanceToReveal: () => void;
}

// Reuse Custom Geometric Portraits
function SuspectVoteAvatar({ seed, isSelected }: { seed: string; isSelected: boolean }) {
  let primaryColor = "#d4a94e";
  let shapePath = "";
  if (seed === 'nguyen_cfo') {
    primaryColor = "#0ea5e9";
    shapePath = "M32 16 L48 48 L16 48 Z";
  } else if (seed === 'lich_secretary') {
    primaryColor = "#ec4899";
    shapePath = "M32 10 A16 16 0 0 1 48 26 L42 48 H22 L16 26 A16 16 0 0 1 32 10 Z";
  } else if (seed === 'tu_tech') {
    primaryColor = "#10b981";
    shapePath = "M20 16 H44 V40 H20 Z";
  } else if (seed === 'thunguyen_wife') {
    primaryColor = "#8b5cf6";
    shapePath = "M32 14 C42 14 46 22 46 32 C46 44 38 48 32 48 Z";
  } else if (seed === 'thuvo_daughter') {
    primaryColor = "#f43f5e";
    shapePath = "M32 12 L46 32 L32 48 L18 32 Z";
  } else if (seed === 'lacho_chef') {
    primaryColor = "#f59e0b";
    shapePath = "M22 18 C22 12 42 12 42 18 L46 48 H18 Z";
  } else if (seed === 'tra_lawyer') {
    primaryColor = "#6366f1";
    shapePath = "M20 48 L32 12 L44 48 Z";
  }

  return (
    <div className={`w-12 h-12 rounded-full border relative flex items-center justify-center transition ${
      isSelected ? 'bg-accent/20 border-accent scale-105 shadow-md shadow-accent/10' : 'bg-primary border-primary-lighter'
    }`}>
      <svg viewBox="0 0 64 64" className="w-full h-full p-1.5">
        <circle cx="32" cy="32" r="28" fill="#0d0d0d" fillOpacity="0.8" stroke="#1a1a1a" strokeWidth="0.5" />
        <path d={shapePath} fill={primaryColor} fillOpacity="0.4" stroke={primaryColor} strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export default function VoteScreen({
  onSubmitVote,
  isVoteSubmitted,
  userVote,
  onAdvanceToReveal
}: VoteScreenProps) {
  const [selectedSuspectId, setSelectedSuspectId] = useState<string>('');
  const [selectedEvidenceId, setSelectedEvidenceId] = useState<string>('');
  const [explanation, setExplanation] = useState<string>('');
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);

  const evidenceOptions = [
    { id: 'serving_log_2140', label: 'Biên bản vòng rót whisky lúc 21:40 (chứng minh chai rượu vẫn sạch)' },
    { id: 'rfid_chip_a3', label: 'RFID Log - Sự xuất hiện của thẻ chip lạ #A3 lúc 22:17' },
    { id: 'bar_sensor_chart', label: 'Biểu đồ 1 - Hoạt động cảm biến hồng ngoại khu bar sẫm tối' },
    { id: 'rfid_register_book', label: 'Sổ đăng ký chip RFID bản cứng (nối chip #A3 với mảng việc mua sắm)' },
    { id: 'financial_deficit_chart', label: 'Biểu đồ 3 - Thâm hụt tài chính 8 quý liên tiếp do Lích duyệt chi' },
    { id: 'gantt_alibi_chart', label: 'Biểu đồ 2 - Khoảng xám tự khai không có alibi của Lích' },
    { id: 'other_evidence', label: 'Khác (Các phát hiện logic gián tiếp kết hợp)' }
  ];

  const isFormValid = selectedSuspectId !== '';

  const handlePreSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid) {
      setShowConfirmModal(true);
    }
  };

  const handleConfirmSubmit = () => {
    onSubmitVote({
      suspectId: selectedSuspectId,
      evidenceId: 'rfid_chip_a3', // Default background fallback for data structure
      explanation: ''
    });
    setShowConfirmModal(false);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <div className="text-center mb-6">
        <span className="text-xs font-mono uppercase tracking-widest text-accent px-3 py-1 bg-primary-light border border-accent/20 rounded-full">
          PHÒNG PHÁN QUYẾT SINOFA
        </span>
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-text-on-dark mt-2.5">
          Nhóm Điều Tra 1, hãy đưa ra kết luận
        </h2>
        <p className="text-xs text-text-muted mt-1 font-serif italic">
          Bản án chính thức chỉ được đệ trình một lần duy nhất. Hãy suy nghĩ chín chắn trước khi đóng ấn.
        </p>
      </div>

      {!isVoteSubmitted ? (
        /* VOTE FORM */
        <form onSubmit={handlePreSubmit} className="space-y-6 bg-primary-light/40 border border-primary-lighter rounded-2xl p-6 md:p-8 backdrop-blur-md shadow-xl">
          {/* QUESTION 1: WHO IS THE KILLER? (FR12 name safety) */}
          <div className="space-y-3">
            <label className="font-serif text-base font-semibold text-accent flex items-center gap-1.5">
              <Users className="w-5 h-5 text-accent" />
              Ai là hung thủ thực sự hạ độc? <span className="text-red-400">*</span>
            </label>
            <p className="text-xs text-text-muted">Chọn duy nhất 1 nghi phạm dựa trên chuỗi liên đới dữ liệu</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
              {suspects.map((s) => {
                const isSelected = selectedSuspectId === s.id;
                return (
                  <div
                    key={s.id}
                    onClick={() => setSelectedSuspectId(s.id)}
                    className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all duration-200 ${
                      isSelected
                        ? 'bg-accent/15 border-accent text-accent font-semibold shadow-inner'
                        : 'bg-primary/50 border-primary-lighter text-text-on-dark hover:border-primary-lighter/80 hover:bg-primary-light/50'
                    }`}
                  >
                    <SuspectVoteAvatar seed={s.avatarSeed} isSelected={isSelected} />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs md:text-sm font-serif truncate">{s.name}</div>
                      <div className="text-[10px] text-text-muted truncate mt-0.5">{s.title}</div>
                    </div>
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                      isSelected ? 'border-accent bg-accent' : 'border-primary-lighter'
                    }`}>
                      {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-primary" />}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SUBMIT BUTTON */}
          <div className="pt-4 border-t border-primary-lighter/40 flex justify-end">
            <button
              type="submit"
              disabled={!isFormValid}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm shadow-lg transition-all duration-200 active:scale-95 ${
                isFormValid
                  ? 'bg-accent hover:bg-[#bfaeff] text-primary cursor-pointer'
                  : 'bg-primary-lighter text-text-muted opacity-40 cursor-not-allowed'
              }`}
            >
              <ShieldCheck className="w-4 h-4" /> Chốt kết luận & Đệ trình bản án
            </button>
          </div>
        </form>
      ) : (
        /* VOTE SUBMITTED WAITING SCREEN */
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-primary-light/40 border border-primary-lighter rounded-2xl p-8 text-center backdrop-blur-md shadow-2xl max-w-lg mx-auto space-y-6"
        >
          <div className="flex justify-center">
            <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-full text-emerald-500 animate-pulse">
              <ShieldCheck className="w-12 h-12" />
            </div>
          </div>
          <div className="space-y-2">
            <h3 className="font-serif text-xl font-bold text-accent">Bản án đã được đệ trình thành công!</h3>
            <p className="text-xs text-text-on-dark max-w-sm mx-auto leading-relaxed font-sans">
              Chúng tôi đã ghi nhận phiếu vote kết tội của bạn và lưu trữ vào sổ sách lưu vết sảnh án biệt thự Sinofa.
            </p>
          </div>

          <div className="bg-[#0d0d0d] p-4 rounded-xl border border-primary-lighter text-left font-sans text-xs flex justify-between items-center">
            <span className="text-text-muted">Bị cáo kết tội:</span>
            <strong className="text-accent">
              {suspects.find((s) => s.id === userVote?.suspectId)?.name || 'Chưa rõ'}
            </strong>
          </div>

          <div className="pt-4 border-t border-primary-lighter/40 space-y-3">
            <p className="text-[11px] text-text-muted italic leading-relaxed">
              *Hãy chờ người quản trò (Facilitator) tổng hợp nhanh kết quả vote bằng tay của tất cả người chơi trước khi bấm nút mở hòm hồ sơ mật bên dưới.
            </p>
            <button
              onClick={onAdvanceToReveal}
              className="w-full bg-accent hover:bg-[#bfaeff] text-primary font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer"
            >
              Mở hòm hồ sơ mật & Reveal &rarr;
            </button>
          </div>
        </motion.div>
      )}

      {/* CONFIRMATION DIALOG MODAL */}
      <AnimatePresence>
        {showConfirmModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/95 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#0d0d0d] border-2 border-accent/40 rounded-xl p-6 max-w-md w-full text-center space-y-4 shadow-2xl"
            >
              <div className="flex justify-center">
                <AlertCircle className="w-12 h-12 text-accent animate-bounce" />
              </div>
              <div className="space-y-1">
                <h4 className="font-serif text-lg font-bold text-accent">Xác nhận nộp bản án?</h4>
                <p className="text-xs text-text-on-dark font-sans leading-relaxed">
                  Bản án một khi đã đệ trình sẽ được mã hóa vĩnh viễn trên máy chủ của Villa và không thể sửa đổi hay rút lại. Bạn đã chắc chắn về suy luận của mình?
                </p>
              </div>

              <div className="bg-primary/60 p-3 rounded-lg text-left text-xs border border-primary-lighter space-y-1 font-mono">
                <div className="text-text-muted">
                  THỦ PHẠM: <strong className="text-accent">{suspects.find((s) => s.id === selectedSuspectId)?.name}</strong>
                </div>
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  onClick={() => setShowConfirmModal(false)}
                  className="flex-1 py-2.5 bg-primary border border-primary-lighter hover:bg-primary-light text-text-on-dark rounded-lg text-xs font-semibold transition"
                >
                  Kiểm tra lại
                </button>
                <button
                  onClick={handleConfirmSubmit}
                  className="flex-1 py-2.5 bg-accent hover:bg-[#bfaeff] text-primary rounded-lg text-xs font-bold transition shadow"
                >
                  Đồng ý, Chốt nộp!
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
