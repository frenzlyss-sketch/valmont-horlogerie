"use client";

import React, { useState } from "react";
import { Check, MapPin } from "lucide-react";
import { SALONS, TIMEPIECES } from "@/data/watches";

interface SalonConciergeProps {
  selectedModel: string;
  onChangeModel: (name: string) => void;
}

export default function SalonConcierge({
  selectedModel,
  onChangeModel,
}: SalonConciergeProps) {
  const [selectedSalon, setSelectedSalon] = useState<string>(SALONS[0].city);
  const [guestName, setGuestName] = useState("");
  const [guestContact, setGuestContact] = useState("");
  const [preferredDate, setPreferredDate] = useState("2026-12-12");
  const [submittedDossier, setSubmittedDossier] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestContact.trim()) return;
    const code = `VF-${Math.floor(1040 + Math.random() * 8900)}`;
    setSubmittedDossier(code);
  };

  return (
    <section
      id="salons"
      className="bg-[#F5F1EA] text-[#0E1622] py-24 lg:py-32 border-t border-[#DDD5C7]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
          {/* Left: Global Boutiques & Manufacture */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-[#1F4778] mb-3">
                Частная аллокация
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl leading-[1.08] font-normal">
                Салоны и запись на просмотр
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#45505F] mt-4 font-light">
                Годовой выпуск мануфактуры ограничен сорока одним экземпляром.
                Личная презентация калибра и примерка проходят за закрытыми
                дверями при участии старшего часового эксперта.
              </p>
            </div>

            <div className="divide-y divide-[#DDD5C7] border-t border-b border-[#DDD5C7]">
              {SALONS.map((salon) => (
                <div key={salon.city} className="py-5 space-y-1.5">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-editorial text-2xl text-[#0E1622]">
                      {salon.city}
                    </h3>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#1F4778]">
                      {salon.country}
                    </span>
                  </div>
                  <p className="text-sm text-[#394554] flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#5B6573] shrink-0" />
                    {salon.address}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5B6573] pt-1 tabular-nums">
                    <span>{salon.hours}</span>
                    <span>{salon.phone}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Bespoke Appointment Dossier Form */}
          <div className="lg:col-span-7 bg-[#FAF8F4] border border-[#DDD5C7] p-8 sm:p-12">
            {submittedDossier ? (
              <div className="h-full flex flex-col justify-center space-y-6 py-8">
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#1F4778]">
                  <Check className="w-4 h-4" />
                  Заявка зарегистрирована в реестре бутика
                </div>
                <h3 className="font-editorial text-3xl sm:text-4xl text-[#0E1622]">
                  Персональное досье {submittedDossier}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#45505F] max-w-lg">
                  Уважаемый {guestName}, ваш запрос на закрытый просмотр модели{" "}
                  <span className="text-[#0E1622] font-medium">
                    {selectedModel}
                  </span>{" "}
                  в салоне{" "}
                  <span className="text-[#0E1622] font-medium">
                    {selectedSalon}
                  </span>{" "}
                  ({preferredDate}) передан директору салона. Консьерж свяжется
                  с вами по контакту {guestContact} в течение двух часов.
                </p>
                <div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedDossier(null);
                      setGuestName("");
                      setGuestContact("");
                    }}
                    className="px-6 py-3 border border-[#0E1622] text-xs uppercase tracking-[0.2em] hover:bg-[#0E1622] hover:text-[#FAF8F4] transition-colors"
                  >
                    Оформить еще один запрос
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="border-b border-[#E5DEC9] pb-4">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#5B6573]">
                    Консьерж-служба Valmont &amp; Fils
                  </p>
                  <h3 className="font-editorial text-3xl mt-1">
                    Запросить индивидуальный просмотр
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="model-select"
                      className="block text-[11px] uppercase tracking-[0.2em] text-[#5B6573] mb-2"
                    >
                      Интересующий калибр
                    </label>
                    <select
                      id="model-select"
                      value={selectedModel}
                      onChange={(e) => onChangeModel(e.target.value)}
                      className="w-full bg-[#F5F1EA] border border-[#D4CCB9] px-4 py-3 text-sm text-[#0E1622] focus:outline-none focus:border-[#1F4778]"
                    >
                      {TIMEPIECES.map((w) => (
                        <option key={w.id} value={w.name}>
                          {w.name} ({w.reference})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="salon-select"
                      className="block text-[11px] uppercase tracking-[0.2em] text-[#5B6573] mb-2"
                    >
                      Салон презентации
                    </label>
                    <select
                      id="salon-select"
                      value={selectedSalon}
                      onChange={(e) => setSelectedSalon(e.target.value)}
                      className="w-full bg-[#F5F1EA] border border-[#D4CCB9] px-4 py-3 text-sm text-[#0E1622] focus:outline-none focus:border-[#1F4778]"
                    >
                      {SALONS.map((s) => (
                        <option key={s.city} value={s.city}>
                          {s.city}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="guest-name"
                      className="block text-[11px] uppercase tracking-[0.2em] text-[#5B6573] mb-2"
                    >
                      Имя и фамилия
                    </label>
                    <input
                      id="guest-name"
                      type="text"
                      required
                      placeholder="Александр Соколов"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      className="w-full bg-[#F5F1EA] border border-[#D4CCB9] px-4 py-3 text-sm text-[#0E1622] placeholder:text-[#8E96A0] focus:outline-none focus:border-[#1F4778]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="guest-contact"
                      className="block text-[11px] uppercase tracking-[0.2em] text-[#5B6573] mb-2"
                    >
                      Телефон или E-mail
                    </label>
                    <input
                      id="guest-contact"
                      type="text"
                      required
                      placeholder="+41 79 000 00 00"
                      value={guestContact}
                      onChange={(e) => setGuestContact(e.target.value)}
                      className="w-full bg-[#F5F1EA] border border-[#D4CCB9] px-4 py-3 text-sm text-[#0E1622] placeholder:text-[#8E96A0] focus:outline-none focus:border-[#1F4778]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="visit-date"
                    className="block text-[11px] uppercase tracking-[0.2em] text-[#5B6573] mb-2"
                  >
                    Предпочтительная дата визита
                  </label>
                  <input
                    id="visit-date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full sm:w-64 bg-[#F5F1EA] border border-[#D4CCB9] px-4 py-3 text-sm text-[#0E1622] tabular-nums focus:outline-none focus:border-[#1F4778]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#606A78] max-w-xs">
                    Конфиденциальность обращения гарантируется уставом
                    мануфактуры Valmont &amp; Fils.
                  </p>
                  <button
                    type="submit"
                    className="px-8 py-4 bg-[#1F4778] text-[#FAF8F4] text-xs uppercase tracking-[0.22em] hover:bg-[#143257] transition-colors duration-500 cursor-pointer"
                  >
                    Отправить запрос
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
