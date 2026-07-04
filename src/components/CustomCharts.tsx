/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { sensorBarChartData, sensorGardenChartData, financialChartData, ganttData } from '../data';

// Helper for hover tooltip positions
interface TooltipState {
  x: number;
  y: number;
  visible: boolean;
  title: string;
  value: string;
  extra?: string;
}

// -------------------------------------------------------------
// CHART 1: Interactive Bar Sensor Chart (Bar Activity)
// -------------------------------------------------------------
export function InteractiveBarSensorChart() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [tooltip, setTooltip] = useState<TooltipState>({
    x: 0,
    y: 0,
    visible: false,
    title: '',
    value: '',
    extra: ''
  });

  const width = 600;
  const height = 240;
  const paddingLeft = 40;
  const paddingRight = 20;
  const paddingTop = 35;
  const paddingBottom = 40;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  const maxSignals = 10;

  // Compute points
  const points = sensorBarChartData.map((d, idx) => {
    const x = paddingLeft + (idx / (sensorBarChartData.length - 1)) * chartWidth;
    const y = paddingTop + chartHeight - (d.signals / maxSignals) * chartHeight;
    return { x, y, ...d, idx };
  });

  // Background shaded area for group toast (21:45 to 22:00)
  // idx 7 is 21:45, idx 8 is 22:00
  const toastLeft = points[7].x;
  const toastRight = points[8].x;

  const handleMouseMove = (e: React.MouseEvent, pt: typeof points[0]) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const svgRect = e.currentTarget.ownerDocument.getElementById('bar-sensor-svg')?.getBoundingClientRect();
    
    // Relative position inside the SVG
    const xPos = e.clientX - (svgRect?.left || 0);
    const yPos = e.clientY - (svgRect?.top || 0);

    let extra = 'Hoạt động tiệc sảnh chính bình thường';
    if (pt.time === '21:45') extra = '⚠️ 21:58 - Đầu bếp La Chô dọn ly và kích hoạt khóa quầy RFID.';
    if (pt.time === '22:15') extra = '🚨 22:17 - Lối vào duy nhất sau giờ khóa bằng mã Chip dự phòng #A3!';
    if (pt.time === '22:30') extra = '🔑 22:32 - Ông Snakes dùng chip cá nhân #A0 vào rót rượu nightcap.';
    if (pt.time === '22:00') extra = '🔒 Cửa đã khóa từ 22:00. Không phát hiện chuyển động.';

    setTooltip({
      x: xPos,
      y: yPos - 15,
      visible: true,
      title: `Thời gian: ${pt.time}`,
      value: `Số tín hiệu cảm biến: ${pt.signals}`,
      extra
    });
    setActiveIdx(pt.idx);
  };

  const handleMouseLeave = () => {
    setTooltip(prev => ({ ...prev, visible: false }));
    setActiveIdx(null);
  };

  // SVG Line path
  const linePath = points.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`).join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${paddingTop + chartHeight} L ${points[0].x} ${paddingTop + chartHeight} Z`;

  return (
    <div className="relative bg-primary-light/40 border border-primary-lighter rounded-xl p-4 md:p-6 backdrop-blur-md shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h4 className="font-serif text-lg font-semibold text-accent flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse"></span>
            Biểu đồ 1: Hoạt động cảm biến sảnh bar theo thời gian
          </h4>
          <p className="text-xs text-text-muted mt-1">Đếm tín hiệu chuyển động hồng ngoại (PIR) ghi nhận tại quầy bar chính</p>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 bg-accent/20 border border-accent rounded-sm"></span>
            <span className="text-text-muted">Khu vực sảnh bar</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 bg-accent/10 border border-dashed border-accent/40 rounded-sm"></span>
            <span className="text-text-muted">Hút thuốc/Toast</span>
          </div>
        </div>
      </div>

      <div className="relative overflow-x-auto">
        <svg
          id="bar-sensor-svg"
          viewBox={`0 0 ${width} ${height}`}
          className="w-full min-w-[500px] h-auto font-mono text-[10px] select-none"
        >
          {/* Grids & Lines */}
          {[0, 2, 4, 6, 8, 10].map((val) => {
            const y = paddingTop + chartHeight - (val / maxSignals) * chartHeight;
            return (
              <g key={val} className="opacity-40">
                <line
                  x1={paddingLeft}
                  y1={y}
                  x2={width - paddingRight}
                  y2={y}
                  stroke="#1a1a1a"
                  strokeDasharray="2 3"
                />
                <text x={paddingLeft - 8} y={y + 4} fill="#888888" textAnchor="end">
                  {val}
                </text>
              </g>
            );
          })}

          {/* Shaded toast garden zone */}
          <rect
            x={toastLeft}
            y={paddingTop}
            width={toastRight - toastLeft}
            height={chartHeight}
            fill="url(#toastGradient)"
            className="transition-opacity duration-300"
          />
          <line
            x1={toastLeft}
            y1={paddingTop}
            x2={toastLeft}
            y2={paddingTop + chartHeight}
            stroke="#a38cf4"
            strokeDasharray="3 3"
            opacity="0.6"
          />
          <line
            x1={toastRight}
            y1={paddingTop}
            x2={toastRight}
            y2={paddingTop + chartHeight}
            stroke="#a38cf4"
            strokeDasharray="3 3"
            opacity="0.6"
          />
          <text
            x={toastLeft + (toastRight - toastLeft) / 2}
            y={paddingTop + 15}
            fill="#a38cf4"
            textAnchor="middle"
            className="font-sans text-[9px] font-medium tracking-wider"
            opacity="0.8"
          >
            21:45 - 22:00 TOAST SÂN VƯỜN
          </text>

          {/* Gradients */}
          <defs>
            <linearGradient id="chartAreaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a38cf4" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#a38cf4" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="toastGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a38cf4" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#a38cf4" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {/* Area Path */}
          <path d={areaPath} fill="url(#chartAreaGradient)" />

          {/* Line Path */}
          <path
            d={linePath}
            fill="none"
            stroke="#a38cf4"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* X Axis ticks */}
          {points.map((pt) => (
            <text
              key={pt.time}
              x={pt.x}
              y={paddingTop + chartHeight + 16}
              fill="#888888"
              textAnchor="middle"
              className="text-[9px]"
            >
              {pt.time}
            </text>
          ))}

          {/* Highlight special events on chart with a custom radar marker */}
          {points.map((pt) => {
            const isHighlight = pt.time === '21:45' || pt.time === '22:15' || pt.time === '22:30';
            if (!isHighlight) return null;
            return (
              <g key={`hl-${pt.time}`}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="8"
                  fill="none"
                  stroke={pt.time === '22:15' ? '#ef4444' : '#a38cf4'}
                  strokeWidth="1"
                  className="animate-ping"
                  opacity="0.5"
                />
              </g>
            );
          })}

          {/* Data Points */}
          {points.map((pt) => {
            const isActive = activeIdx === pt.idx;
            const isCritical = pt.time === '22:15';
            return (
              <g key={pt.time}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isActive ? 6 : 4}
                  fill={isCritical ? '#ef4444' : '#050505'}
                  stroke={isCritical ? '#ffffff' : '#a38cf4'}
                  strokeWidth={isActive ? 3 : 2}
                  className="transition-all duration-200"
                />
              </g>
            );
          })}

          {/* Invisible hover hitboxes for absolute ease-of-use on web & mobile */}
          {points.map((pt) => (
            <rect
              key={`hit-${pt.time}`}
              x={pt.x - 15}
              y={paddingTop}
              width={30}
              height={chartHeight + 15}
              fill="transparent"
              className="cursor-pointer"
              onMouseMove={(e) => handleMouseMove(e, pt)}
              onMouseLeave={handleMouseLeave}
            />
          ))}
        </svg>

        {/* Floating Detective Tooltip inside container */}
        {tooltip.visible && (
          <div
            className="absolute z-30 pointer-events-none bg-[#0d0d0d] border border-[#a38cf4]/40 rounded-lg p-2.5 shadow-2xl max-w-[240px] text-xs transition-all duration-75"
            style={{
              left: `${Math.min(tooltip.x, width - 180)}px`,
              top: `${Math.max(tooltip.y - 70, 0)}px`
            }}
          >
            <div className="font-serif font-bold text-accent mb-1">{tooltip.title}</div>
            <div className="text-text-on-dark font-mono text-[11px] mb-1.5">{tooltip.value}</div>
            {tooltip.extra && (
              <div className="text-[10px] text-text-muted leading-relaxed border-t border-primary-lighter pt-1 italic">
                {tooltip.extra}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="mt-4 border-t border-primary-lighter/40 pt-3 flex items-start gap-2 text-xs">
        <span className="text-accent font-serif font-bold">🔍 Gợi ý:</span>
        <p className="text-text-muted leading-relaxed">
          Ba tín hiệu lẻ loi ghi nhận sau giờ quầy dọn dẹp. Mỗi tín hiệu đại diện cho một lần duy nhất có người hiện diện tại sảnh bar sẫm tối. Hãy đối chiếu các mốc thời gian này với <strong className="text-accent">Bảng 2 (Nhật ký RFID)</strong> để tìm ra danh tính thực của họ.
        </p>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// CHART 2: Interactive Gantt Alibi Chart
// -------------------------------------------------------------
export function InteractiveGanttChart() {
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<{
    x: number;
    y: number;
    visible: boolean;
    name: string;
    range: string;
    status: string;
    explanation: string;
  }>({
    x: 0,
    y: 0,
    visible: false,
    name: '',
    range: '',
    status: '',
    explanation: ''
  });

  const width = 600;
  const height = 300;
  const paddingLeft = 140;
  const paddingRight = 20;
  const paddingTop = 40;
  const paddingBottom = 30;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  // X range helper (21:00 to 22:35 -> total 95 minutes)
  const totalMinutes = 95;
  const timeToX = (timeStr: string) => {
    const [h, m] = timeStr.split(':').map(Number);
    const absMinutes = h * 60 + m;
    const startAbs = 21 * 60; // 21:00 is base
    const offset = absMinutes - startAbs;
    return paddingLeft + (offset / totalMinutes) * chartWidth;
  };

  const rowHeight = chartHeight / ganttData.length;

  const handleBarMouseMove = (
    e: React.MouseEvent,
    suspectName: string,
    suspectId: string,
    start: string,
    end: string,
    confirmed: boolean
  ) => {
    const svgRect = e.currentTarget.ownerDocument.getElementById('gantt-svg')?.getBoundingClientRect();
    const xPos = e.clientX - (svgRect?.left || 0);
    const yPos = e.clientY - (svgRect?.top || 0);

    let explanation = '';
    if (suspectId === 'nguyen') {
      explanation = 'Được nhiều người xác nhận tại sảnh bar đến 21:40, có ảnh toast sân vườn, và Luật sư Trà xác nhận chéo tại thư viện sau đó.';
    } else if (suspectId === 'lich') {
      explanation = confirmed 
        ? 'Có mặt phục vụ sảnh tiệc, có ảnh chụp nhóm tại sân vườn lúc 21:50.'
        : '❌ KHÔNG ALIBI: Tự khai về phòng ngủ tại khu nhà phụ, tuyệt đối không có nhân chứng, camera hay dữ liệu RFID/cảm biến chứng minh.';
    } else if (suspectId === 'tu') {
      explanation = 'Được chứng kiến toast ở sân vườn, sau đó ngồi nói chuyện hút thuốc cùng Thư Võ, kiểm chứng chéo bởi cảm biến sân vườn.';
    } else if (suspectId === 'thu_nguyen') {
      explanation = confirmed
        ? 'Nhiều người nhìn thấy rời sảnh tiệc về phòng.'
        : '⚠️ Tự khai trong phòng ngủ riêng. Dù không có alibi nhưng cơ hội tiếp cận quầy bar sau 21:40 hoàn toàn không có (không sở hữu thẻ RFID).';
    } else if (suspectId === 'thu_vo') {
      explanation = 'Chứng kiến cãi vã lúc 21:30, đứng cạnh quầy lúc 21:35, sau đó có alibi sân vườn cùng Tú khớp chéo với máy móc cảm biến.';
    } else if (suspectId === 'la_cho') {
      explanation = 'Phục vụ tại quầy bar chính, kích hoạt thẻ RFID khóa bar lúc 22:00, sau đó vào dọn dẹp tại bếp chính (được log RFID bếp lưu vết lúc 22:05).';
    } else if (suspectId === 'tra') {
      explanation = 'Uống whisky tại quầy lúc 21:40, có ảnh nhóm, xác nhận chéo cùng Nguyễn tại thư viện và thực hiện cuộc gọi công vụ lúc 23:30.';
    }

    setTooltip({
      x: xPos,
      y: yPos - 15,
      visible: true,
      name: suspectName,
      range: `${start} - ${end}`,
      status: confirmed ? 'ĐÃ ĐƯỢC XÁC MINH' : 'CHỈ LÀ TỰ KHAI (CHƯA KIỂM CHỨNG)',
      explanation
    });
    setHoveredRow(suspectId);
  };

  return (
    <div className="relative bg-primary-light/40 border border-primary-lighter rounded-xl p-4 md:p-6 backdrop-blur-md shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h4 className="font-serif text-lg font-semibold text-accent flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
            Biểu đồ 2: So sánh Alibi (Có xác nhận vs Chỉ tự khai)
          </h4>
          <p className="text-xs text-text-muted mt-1">Đối chiếu khoảng thời gian có chứng cứ ngoại phạm vững chắc với lời khai suông</p>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1">
            <span className="w-3.5 h-2 bg-emerald-700 border border-emerald-500 rounded"></span>
            <span className="text-text-muted">Được xác nhận</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-3.5 h-2 bg-gray-600/40 border border-dashed border-gray-400 rounded"></span>
            <span className="text-text-muted">Chỉ tự khai</span>
          </div>
        </div>
      </div>

      <div className="relative overflow-x-auto">
        <svg
          id="gantt-svg"
          viewBox={`0 0 ${width} ${height}`}
          className="w-full min-w-[540px] h-auto font-mono text-[10px] select-none"
        >
          {/* Time scale line markings */}
          {['21:00', '21:15', '21:30', '21:45', '22:00', '22:15', '22:30', '22:35'].map((time) => {
            const x = timeToX(time);
            return (
              <g key={time} className="opacity-40">
                <line x1={x} y1={paddingTop - 10} x2={x} y2={height - paddingBottom} stroke="#1a1a1a" strokeDasharray="1 3" />
                <text x={x} y={paddingTop - 15} fill="#888888" textAnchor="middle" className="text-[8px]">
                  {time}
                </text>
              </g>
            );
          })}

          {/* Shaded Danger/Opportunity Window (22:00 - 22:32) */}
          <rect
            x={timeToX('22:00')}
            y={paddingTop}
            width={timeToX('22:32') - timeToX('22:00')}
            height={chartHeight}
            fill="#ef4444"
            fillOpacity="0.08"
            stroke="#ef4444"
            strokeDasharray="2 2"
            strokeOpacity="0.3"
          />
          <text
            x={timeToX('22:16')}
            y={height - paddingBottom + 16}
            fill="#ef4444"
            textAnchor="middle"
            className="font-sans text-[8px] font-semibold tracking-wider"
          >
            KHUNG GÂY ÁN QUYẾT ĐỊNH (22:00 - 22:32)
          </text>

          {/* Suspect rows */}
          {ganttData.map((suspect, idx) => {
            const y = paddingTop + idx * rowHeight;
            const isRowHovered = hoveredRow === suspect.id;

            return (
              <g key={suspect.id} className="transition-opacity duration-150">
                {/* Horizontal row lane */}
                <rect
                  x={10}
                  y={y}
                  width={width - 20}
                  height={rowHeight}
                  fill={isRowHovered ? "#111111" : "transparent"}
                  opacity="0.3"
                  className="transition-colors duration-150"
                />

                {/* Suspect Name label */}
                <text
                  x={paddingLeft - 15}
                  y={y + rowHeight / 2 + 3}
                  fill={isRowHovered ? "#bfaeff" : "#ffffff"}
                  textAnchor="end"
                  className="font-sans text-[10px] font-medium"
                >
                  {suspect.name.split(' (')[0]}
                </text>

                {/* Subtitle/Role label under name */}
                <text
                  x={paddingLeft - 15}
                  y={y + rowHeight / 2 + 11}
                  fill="#888888"
                  textAnchor="end"
                  className="font-sans text-[8px] opacity-75"
                >
                  {suspect.name.includes('Giám đốc tài chính') ? 'CFO' : 
                   suspect.name.includes('Thư ký') ? 'Thư ký riêng' :
                   suspect.name.includes('Kỹ thuật') ? 'Kỹ sư cảm biến' :
                   suspect.name.includes('Vợ') ? 'Phu nhân' :
                   suspect.name.includes('Con gái') ? 'Con gái' :
                   suspect.name.includes('Đầu bếp') ? 'Đầu bếp' : 'Luật sư'}
                </text>

                {/* Draw the timeline bars */}
                {suspect.ranges.map((range, rangeIdx) => {
                  const xStart = timeToX(range.start);
                  const xEnd = timeToX(range.end);
                  const barWidth = xEnd - xStart;
                  const barY = y + 4;
                  const barHeight = rowHeight - 16;

                  return (
                    <g key={rangeIdx}>
                      <rect
                        x={xStart}
                        y={barY}
                        width={barWidth}
                        height={barHeight}
                        rx="3"
                        fill={range.confirmed ? 'url(#ganttConfirmedGradient)' : 'url(#ganttUnconfirmedGradient)'}
                        stroke={range.confirmed ? '#10b981' : '#9ca3af'}
                        strokeWidth="1"
                        strokeDasharray={range.confirmed ? '0' : '3 2'}
                        opacity={isRowHovered ? 1.0 : 0.8}
                        className="transition-all duration-150 cursor-help"
                        onMouseMove={(e) => handleBarMouseMove(e, suspect.name, suspect.id, range.start, range.end, range.confirmed)}
                        onMouseLeave={() => {
                          setTooltip(prev => ({ ...prev, visible: false }));
                          setHoveredRow(null);
                        }}
                      />
                    </g>
                  );
                })}
              </g>
            );
          })}

          {/* Gradients */}
          <defs>
            <linearGradient id="ganttConfirmedGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#059669" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
            <linearGradient id="ganttUnconfirmedGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4b5563" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#374151" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </svg>

        {/* Floating Tooltip */}
        {tooltip.visible && (
          <div
            className="absolute z-30 pointer-events-none bg-[#0d0d0d] border border-[#a38cf4]/40 rounded-lg p-2.5 shadow-2xl max-w-[280px] text-xs transition-all duration-75"
            style={{
              left: `${Math.min(tooltip.x + 10, width - 290)}px`,
              top: `${Math.max(tooltip.y - 85, 0)}px`
            }}
          >
            <div className="font-serif font-bold text-accent mb-0.5">{tooltip.name}</div>
            <div className="font-mono text-[9px] text-[#9ca3af] tracking-wider mb-1">KHOẢNG THỜI GIAN: {tooltip.range}</div>
            <div className={`font-sans font-bold text-[9px] px-1.5 py-0.5 rounded inline-block mb-1.5 ${
              tooltip.status.includes('XÁC MINH') ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-red-950 text-red-400 border border-red-900'
            }`}>
              {tooltip.status}
            </div>
            <div className="text-[10px] text-text-on-dark leading-relaxed italic border-t border-primary-lighter/40 pt-1.5">
              {tooltip.explanation}
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 border-t border-primary-lighter/40 pt-3 flex items-start gap-2 text-xs">
        <span className="text-red-400 font-serif font-bold">⚠️ Điểm sư phạm:</span>
        <p className="text-text-muted leading-relaxed">
          Hãy quan sát kỹ hai người có khoảng trống "Tự khai" (màu xám) dài nhất sau 22:00: <strong className="text-accent">Thư ký Lích</strong> và <strong className="text-accent">Vợ Thư Nguyễn</strong>. Tuy nhiên, chỉ một trong hai người có cơ hội đột nhập khu bar (sở hữu chip RFID khả dụng sau khi đầu bếp khóa quầy). Việc thiếu alibi chỉ thực sự nguy hiểm khi trùng khớp với cửa sổ cơ hội thực tế!
        </p>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// CHART 3: Interactive Financial Deficit Bar Chart
// -------------------------------------------------------------
export function InteractiveFinancialBarChart() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [tooltip, setTooltip] = useState<{
    x: number;
    y: number;
    visible: boolean;
    quarter: string;
    value: string;
    cum: string;
    event?: string;
  }>({
    x: 0,
    y: 0,
    visible: false,
    quarter: '',
    value: '',
    cum: ''
  });

  const width = 600;
  const height = 240;
  const paddingLeft = 45;
  const paddingRight = 20;
  const paddingTop = 30;
  const paddingBottom = 40;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  const maxVal = 250;
  const barWidth = chartWidth / financialChartData.length - 12;

  // Compute total cumulative deficit on the fly
  let currentCum = 0;
  const dataWithCum = financialChartData.map((d) => {
    currentCum += d.diff;
    return { ...d, cumulative: currentCum };
  });

  const handleBarMouseMove = (e: React.MouseEvent, qData: typeof dataWithCum[0], idx: number) => {
    const svgRect = e.currentTarget.ownerDocument.getElementById('financial-svg')?.getBoundingClientRect();
    const xPos = e.clientX - (svgRect?.left || 0);
    const yPos = e.clientY - (svgRect?.top || 0);

    let event = undefined;
    if (idx === 7) {
      event = '🚨 Q8: Phát hiện người mới nhận bàn giao vị trí quản lý vận hành (3 tuần trước). Ông Snakes lên lịch Kiểm toán độc lập bất ngờ vào sáng thứ Hai (2 ngày trước).';
    } else if (idx === 6) {
      event = '💸 Chi tiêu tiếp tục vượt kiểm soát. Khoản nợ lương đầu bếp và các nhà cung cấp vận chuyển bắt đầu phình to.';
    }

    setTooltip({
      x: xPos,
      y: yPos - 15,
      visible: true,
      quarter: `Báo cáo tài chính Quý: ${qData.quarter}`,
      value: `Thất thoát quỹ phát sinh: ${qData.diff} triệu VND`,
      cum: `Thâm hụt quỹ lũy kế: ${qData.cumulative} triệu VND`,
      event
    });
    setActiveIdx(idx);
  };

  return (
    <div className="relative bg-primary-light/40 border border-primary-lighter rounded-xl p-4 md:p-6 backdrop-blur-md shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h4 className="font-serif text-lg font-semibold text-accent flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
            Biểu đồ 3: Biến động thâm hụt ngân sách Villa (8 Quý gần nhất)
          </h4>
          <p className="text-xs text-text-muted mt-1">Chênh lệch giữa chi phí thực tế duyệt mua sắm hằng ngày và ngân sách phê duyệt (triệu VND)</p>
        </div>
        <div className="text-right">
          <span className="text-[10px] uppercase tracking-wider text-text-muted">Tổng thâm hụt quỹ lũy kế</span>
          <div className="text-accent font-mono font-bold text-lg">~885.000.000 VND</div>
        </div>
      </div>

      <div className="relative overflow-x-auto">
        <svg
          id="financial-svg"
          viewBox={`0 0 ${width} ${height}`}
          className="w-full min-w-[500px] h-auto font-mono text-[10px] select-none"
        >
          {/* Grids */}
          {[0, 50, 100, 150, 200, 250].map((val) => {
            const y = paddingTop + chartHeight - (val / maxVal) * chartHeight;
            return (
              <g key={val} className="opacity-40">
                <line x1={paddingLeft} y1={y} x2={width - paddingRight} y2={y} stroke="#1a1a1a" strokeDasharray="1 3" />
                <text x={paddingLeft - 8} y={y + 4} fill="#888888" textAnchor="end">
                  {val}M
                </text>
              </g>
            );
          })}

          {/* Render columns */}
          {dataWithCum.map((d, idx) => {
            const barHeight = (d.diff / maxVal) * chartHeight;
            const x = paddingLeft + idx * (chartWidth / dataWithCum.length) + 6;
            const y = paddingTop + chartHeight - barHeight;
            const isActive = activeIdx === idx;
            const isQ8 = idx === 7;

            return (
              <g key={d.quarter}>
                {/* Column Rectangle */}
                <rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={barHeight}
                  rx="4"
                  fill={isQ8 ? 'url(#q8ColumnGradient)' : isActive ? 'url(#activeColumnGradient)' : 'url(#columnGradient)'}
                  stroke={isQ8 ? '#ef4444' : isActive ? '#a38cf4' : '#1a1a1a'}
                  strokeWidth={isActive ? 1.5 : 1}
                  className="transition-all duration-150 cursor-pointer"
                  onMouseMove={(e) => handleBarMouseMove(e, d, idx)}
                  onMouseLeave={() => {
                    setTooltip(prev => ({ ...prev, visible: false }));
                    setActiveIdx(null);
                  }}
                />

                {/* Text values above bars */}
                <text
                  x={x + barWidth / 2}
                  y={y - 6}
                  fill={isQ8 ? '#ef4444' : isActive ? '#a38cf4' : '#888888'}
                  textAnchor="middle"
                  className={`text-[9px] font-semibold ${isQ8 ? 'animate-bounce' : ''}`}
                >
                  +{d.diff}M
                </text>

                {/* X labels */}
                <text
                  x={x + barWidth / 2}
                  y={paddingTop + chartHeight + 16}
                  fill="#888888"
                  textAnchor="middle"
                  className="text-[9px]"
                >
                  {d.quarter}
                </text>
              </g>
            );
          })}

          {/* Gradients */}
          <defs>
            <linearGradient id="columnGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a38cf4" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#a38cf4" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="activeColumnGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a38cf4" />
              <stop offset="100%" stopColor="#a38cf4" stopOpacity="0.3" />
            </linearGradient>
            <linearGradient id="q8ColumnGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#ef4444" stopOpacity="0.3" />
            </linearGradient>
          </defs>
        </svg>

        {/* Floating Tooltip */}
        {tooltip.visible && (
          <div
            className="absolute z-30 pointer-events-none bg-[#0d0d0d] border border-[#a38cf4]/40 rounded-lg p-2.5 shadow-2xl max-w-[280px] text-xs transition-all duration-75"
            style={{
              left: `${Math.min(tooltip.x + 10, width - 290)}px`,
              top: `${Math.max(tooltip.y - 80, 0)}px`
            }}
          >
            <div className="font-serif font-bold text-accent mb-0.5">{tooltip.quarter}</div>
            <div className="text-text-on-dark font-mono text-[11px] font-medium mb-0.5">{tooltip.value}</div>
            <div className="text-accent/90 font-mono text-[10px] font-bold mb-1.5">{tooltip.cum}</div>
            {tooltip.event && (
              <div className="text-[10px] text-red-200 bg-red-950/40 p-1.5 rounded border border-red-900 leading-relaxed italic">
                {tooltip.event}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="mt-4 border-t border-primary-lighter/40 pt-3 flex flex-col gap-1 text-xs">
        <div className="flex items-start gap-2">
          <span className="text-accent font-serif font-bold">📜 Chú thích Kế toán:</span>
          <p className="text-text-on-dark font-serif italic">
            "Ghi chú của phòng kế toán: các khoản chi phát sinh được duyệt qua quy trình mua sắm nội bộ do Thư ký riêng phụ trách."
          </p>
        </div>
        <div className="flex items-start gap-2 mt-1 opacity-80">
          <span className="text-red-400 font-serif font-bold">🔍 Gợi ý:</span>
          <p className="text-text-muted">
            Quỹ chi tiêu hằng ngày bị thất thoát tăng dần suốt 8 quý vừa qua. Hãy xâu chuỗi thông tin này với nhiệm vụ quản lý thực tế của Thư ký riêng để có đáp án cuối cùng.
          </p>
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// CHART 4: Interactive Garden Sensor Chart
// -------------------------------------------------------------
export function InteractiveGardenSensorChart() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [tooltip, setTooltip] = useState<TooltipState>({
    x: 0,
    y: 0,
    visible: false,
    title: '',
    value: '',
    extra: ''
  });

  const width = 600;
  const height = 200;
  const paddingLeft = 40;
  const paddingRight = 20;
  const paddingTop = 30;
  const paddingBottom = 35;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  const maxSignals = 15;

  // Compute points
  const points = sensorGardenChartData.map((d, idx) => {
    const x = paddingLeft + (idx / (sensorGardenChartData.length - 1)) * chartWidth;
    const y = paddingTop + chartHeight - (d.signals / maxSignals) * chartHeight;
    return { x, y, ...d, idx };
  });

  const handleMouseMove = (e: React.MouseEvent, pt: typeof points[0]) => {
    const svgRect = e.currentTarget.ownerDocument.getElementById('garden-sensor-svg')?.getBoundingClientRect();
    const xPos = e.clientX - (svgRect?.left || 0);
    const yPos = e.clientY - (svgRect?.top || 0);

    let extra = 'Hoạt động sân vườn bình thường';
    if (pt.time === '21:45') {
      extra = '🎉 Đỉnh 14 tín hiệu: Khớp hoàn chỉnh với lúc toàn bộ thành viên ra sân toast nâng ly chúc mừng kỷ niệm.';
    } else if (pt.time === '22:00' || pt.time === '22:15') {
      extra = '👥 3 tín hiệu: Khớp hoàn hảo với alibi 2 người (Thư Võ & Tú) ngồi hút thuốc trò chuyện tại sân vườn tĩnh lặng.';
    } else if (pt.time === '22:30') {
      extra = '🚶 1 tín hiệu đơn lẻ: Tú và Thư Võ kết thúc trò chuyện, di chuyển tản ra đi vào trong sảnh chính.';
    }

    setTooltip({
      x: xPos,
      y: yPos - 15,
      visible: true,
      title: `Sân vườn: ${pt.time}`,
      value: `Số tín hiệu cảm biến: ${pt.signals}`,
      extra
    });
    setActiveIdx(pt.idx);
  };

  const handleMouseLeave = () => {
    setTooltip(prev => ({ ...prev, visible: false }));
    setActiveIdx(null);
  };

  // SVG paths
  const linePath = points.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`).join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${paddingTop + chartHeight} L ${points[0].x} ${paddingTop + chartHeight} Z`;

  return (
    <div className="relative bg-primary-light/40 border border-primary-lighter rounded-xl p-4 md:p-6 backdrop-blur-md shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h4 className="font-serif text-lg font-semibold text-accent flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
            Biểu đồ 4: Hoạt động cảm biến sân vườn (21:30 - 23:00)
          </h4>
          <p className="text-xs text-text-muted mt-1">Ghi nhận lưu lượng chuyển động ngoài trời dùng để xác thực alibi chéo</p>
        </div>
      </div>

      <div className="relative overflow-x-auto">
        <svg
          id="garden-sensor-svg"
          viewBox={`0 0 ${width} ${height}`}
          className="w-full min-w-[500px] h-auto font-mono text-[10px] select-none"
        >
          {/* Grids */}
          {[0, 3, 6, 9, 12, 15].map((val) => {
            const y = paddingTop + chartHeight - (val / maxSignals) * chartHeight;
            return (
              <g key={val} className="opacity-40">
                <line x1={paddingLeft} y1={y} x2={width - paddingRight} y2={y} stroke="#1a1a1a" strokeDasharray="1 3" />
                <text x={paddingLeft - 8} y={y + 4} fill="#888888" textAnchor="end">
                  {val}
                </text>
              </g>
            );
          })}

          <defs>
            <linearGradient id="gardenAreaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#059669" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#059669" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Area */}
          <path d={areaPath} fill="url(#gardenAreaGradient)" />

          {/* Line */}
          <path
            d={linePath}
            fill="none"
            stroke="#059669"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* X ticks */}
          {points.map((pt) => (
            <text
              key={pt.time}
              x={pt.x}
              y={paddingTop + chartHeight + 16}
              fill="#888888"
              textAnchor="middle"
              className="text-[9px]"
            >
              {pt.time}
            </text>
          ))}

          {/* Points */}
          {points.map((pt) => {
            const isActive = activeIdx === pt.idx;
            return (
              <circle
                key={pt.time}
                cx={pt.x}
                cy={pt.y}
                r={isActive ? 5 : 3.5}
                fill="#050505"
                stroke="#059669"
                strokeWidth={isActive ? 2.5 : 1.5}
                className="transition-all duration-200"
              />
            );
          })}

          {/* Hitboxes */}
          {points.map((pt) => (
            <rect
              key={`garden-hit-${pt.time}`}
              x={pt.x - 15}
              y={paddingTop}
              width={30}
              height={chartHeight + 15}
              fill="transparent"
              className="cursor-pointer"
              onMouseMove={(e) => handleMouseMove(e, pt)}
              onMouseLeave={handleMouseLeave}
            />
          ))}
        </svg>

        {/* Floating Tooltip */}
        {tooltip.visible && (
          <div
            className="absolute z-30 pointer-events-none bg-[#0d0d0d] border border-emerald-500/30 rounded-lg p-2.5 shadow-2xl max-w-[240px] text-xs transition-all duration-75"
            style={{
              left: `${Math.min(tooltip.x, width - 180)}px`,
              top: `${Math.max(tooltip.y - 70, 0)}px`
            }}
          >
            <div className="font-serif font-bold text-emerald-400 mb-1">{tooltip.title}</div>
            <div className="text-text-on-dark font-mono text-[11px] mb-1.5">{tooltip.value}</div>
            {tooltip.extra && (
              <div className="text-[10px] text-text-muted leading-relaxed border-t border-primary-lighter/40 pt-1 italic">
                {tooltip.extra}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="mt-4 border-t border-primary-lighter/40 pt-3 flex items-start gap-2 text-xs">
        <span className="text-emerald-400 font-serif font-bold">💡 Chứng minh ngoại phạm:</span>
        <p className="text-text-muted leading-relaxed">
          Biểu đồ cảm biến này cung cấp một nguồn kiểm chứng chéo máy móc độc lập cho lời khai của <strong className="text-accent">Thư Võ (Con gái)</strong> và <strong className="text-accent">Tú (Kỹ sư)</strong>. Lượng chuyển động ở mức cực thấp nhưng nhất quán chứng minh hai người đã thực sự ở sân vườn trong suốt khung giờ chí mạng.
        </p>
      </div>
    </div>
  );
}
