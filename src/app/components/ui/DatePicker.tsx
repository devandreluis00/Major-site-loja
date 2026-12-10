"use client";

import { useState } from "react";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";

const MONTHS = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

const WEEKDAYS = ["D", "S", "T", "Q", "Q", "S", "S"];

interface DatePickerProps {
  value: string; // YYYY-MM-DD
  onChange: (value: string) => void;
  placeholder?: string;
}

export function DatePicker({
  value,
  onChange,
  placeholder = "Data de nascimento",
}: DatePickerProps) {
  const [open, setOpen] = useState(false);

  const parsed = value ? value.split("-").map(Number) : null;
  const initialYear = parsed && parsed[0] ? parsed[0] : 2002;
  const initialMonth = parsed && parsed[1] ? parsed[1] - 1 : 0;

  const [viewYear, setViewYear] = useState(initialYear);
  const [viewMonth, setViewMonth] = useState(initialMonth);

  const currentYear = 2026;
  const years = Array.from({ length: 100 }, (_, i) => currentYear - i);

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const formattedDisplay =
    parsed && parsed.length === 3
      ? `${String(parsed[2]).padStart(2, "0")}/${String(parsed[1]).padStart(2, "0")}/${parsed[0]}`
      : "";

  const handleSelectDay = (day: number) => {
    const mm = String(viewMonth + 1).padStart(2, "0");
    const dd = String(day).padStart(2, "0");
    onChange(`${viewYear}-${mm}-${dd}`);
    setOpen(false);
  };

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`flex h-14 w-full items-center justify-between rounded-md bg-[#071615] px-4 text-left outline-none ring-1 transition ${
          open ? "ring-[#eab308]" : "ring-white/10 hover:ring-[#eab308]/60"
        }`}
      >
        <span className={formattedDisplay ? "text-white" : "text-white/80"}>
          {formattedDisplay || placeholder}
        </span>
        <Calendar size={18} className="text-[#eab308]" />
      </button>

      {open && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setOpen(false)}
          />
          <div className="absolute left-0 top-16 z-50 w-72 rounded-xl border border-[#eab308]/50 bg-[#071615] p-4 text-white shadow-2xl">
            {/* Header with Month & Year selects */}
            <div className="mb-3 flex items-center justify-between gap-1.5">
              <button
                type="button"
                onClick={prevMonth}
                className="grid size-8 place-items-center rounded-md bg-[#0f2927] text-white transition hover:bg-[#eab308] hover:text-[#071615]"
                aria-label="Mês anterior"
              >
                <ChevronLeft size={16} />
              </button>

              <div className="flex flex-1 gap-1.5">
                <select
                  value={viewMonth}
                  onChange={(e) => setViewMonth(Number(e.target.value))}
                  className="h-8 flex-1 rounded-md bg-[#0f2927] px-2 text-xs font-bold text-white outline-none focus:ring-1 focus:ring-[#eab308]"
                >
                  {MONTHS.map((m, idx) => (
                    <option key={m} value={idx}>
                      {m}
                    </option>
                  ))}
                </select>

                <select
                  value={viewYear}
                  onChange={(e) => setViewYear(Number(e.target.value))}
                  className="h-8 w-20 rounded-md bg-[#0f2927] px-2 text-xs font-bold text-white outline-none focus:ring-1 focus:ring-[#eab308]"
                >
                  {years.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={nextMonth}
                className="grid size-8 place-items-center rounded-md bg-[#0f2927] text-white transition hover:bg-[#eab308] hover:text-[#071615]"
                aria-label="Próximo mês"
              >
                <ChevronRight size={16} />
              </button>
            </div>

            {/* Weekday labels */}
            <div className="mb-1.5 grid grid-cols-7 text-center text-[11px] font-bold text-[#eab308]">
              {WEEKDAYS.map((day, idx) => (
                <span key={idx}>{day}</span>
              ))}
            </div>

            {/* Days grid */}
            <div className="grid grid-cols-7 gap-1 text-center text-xs">
              {Array.from({ length: firstDayOfMonth }).map((_, idx) => (
                <span key={`empty-${idx}`} />
              ))}
              {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(
                (day) => {
                  const isSelected =
                    parsed &&
                    parsed[0] === viewYear &&
                    parsed[1] === viewMonth + 1 &&
                    parsed[2] === day;
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => handleSelectDay(day)}
                      className={`grid size-8 place-items-center rounded-md font-semibold transition ${
                        isSelected
                          ? "bg-[#eab308] font-extrabold text-[#071615]"
                          : "hover:bg-[#0f2927]"
                      }`}
                    >
                      {day}
                    </button>
                  );
                }
              )}
            </div>

            {/* Footer actions */}
            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-xs">
              <button
                type="button"
                onClick={() => {
                  onChange("");
                  setOpen(false);
                }}
                className="font-semibold text-white/85 hover:text-red-400"
              >
                Limpar
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="font-bold text-[#eab308] hover:underline"
              >
                Fechar
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
