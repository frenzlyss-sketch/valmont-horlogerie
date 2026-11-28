"use client";

import React, { useState } from "react";
import { Check, MapPin } from "lucide-react";
import { getSalons, getTimepieces, type Lang } from "@/data/watches";

interface SalonConciergeProps {
  lang: Lang;
  selectedModel: string;
  onChangeModel: (name: string) => void;
}

export default function SalonConcierge({
  lang,
  selectedModel,
  onChangeModel,
}: SalonConciergeProps) {
  const salons = getSalons(lang);
  const timepieces = getTimepieces(lang);
  const [selectedSalon, setSelectedSalon] = useState<string>(salons[0].city);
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
      className="bg-[#F6F1E7] text-[#161412] py-24 lg:py-32 border-t border-[#DCD3C2]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
          <div className="lg:col-span-5 space-y-10">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-[#C45C39] mb-3 font-medium">
                {lang === "en" ? "Private Allocation" : "Частная аллокация"}
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl leading-[1.06] font-normal">
                {lang === "en"
                  ? "Salons & Private Viewings"
                  : "Салоны и запись на просмотр"}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#5B5247] mt-4 font-light">
                {lang === "en"
                  ? "Annual production at the Fleurier manufacture is strictly capped at forty-one pieces. Private calibre presentations are hosted behind closed doors with a senior horological specialist."
                  : "Годовой выпуск мануфактуры ограничен сорока одним экземпляром. Личная презентация калибра и примерка проходят за закрытыми дверями при участии старшего часового эксперта."}
              </p>
            </div>

            <div className="divide-y divide-[#DCD3C2] border-t border-b border-[#DCD3C2]">
              {salons.map((salon) => (
                <div key={salon.city} className="py-5 space-y-1.5">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-editorial text-2xl text-[#161412]">
                      {salon.city}
                    </h3>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#C45C39]">
                      {salon.country}
                    </span>
                  </div>
                  <p className="text-sm text-[#4E463D] flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#786F63] shrink-0" />
                    {salon.address}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B6155] pt-1 tabular-nums">
                    <span>{salon.hours}</span>
                    <span>{salon.phone}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#FFFDF9] border border-[#DCD3C2] p-8 sm:p-12">
            {submittedDossier ? (
              <div className="h-full flex flex-col justify-center space-y-6 py-8">
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#C45C39]">
                  <Check className="w-4 h-4" />
                  {lang === "en"
                    ? "Request recorded in the boutique register"
                    : "Заявка зарегистрирована в реестре бутика"}
                </div>
                <h3 className="font-editorial text-3xl sm:text-4xl text-[#161412]">
                  {lang === "en"
                    ? `Private Dossier ${submittedDossier}`
                    : `Персональное досье ${submittedDossier}`}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#5B5247] max-w-lg">
                  {lang === "en" ? (
                    <>
                      Dear {guestName}, your private viewing request for{" "}
                      <span className="text-[#161412] font-medium">
                        {selectedModel}
                      </span>{" "}
                      at{" "}
                      <span className="text-[#161412] font-medium">
                        {selectedSalon}
                      </span>{" "}
                      ({preferredDate}) has been assigned to our salon director.
                      Our concierge will reach you at {guestContact} within two
                      hours.
                    </>
                  ) : (
                    <>
                      Уважаемый {guestName}, ваш запрос на закрытый просмотр
                      модели{" "}
                      <span className="text-[#161412] font-medium">
                        {selectedModel}
                      </span>{" "}
                      в салоне{" "}
                      <span className="text-[#161412] font-medium">
                        {selectedSalon}
                      </span>{" "}
                      ({preferredDate}) передан директору салона. Консьерж
                      свяжется с вами по контакту {guestContact} в течение двух
                      часов.
                    </>
                  )}
                </p>
                <div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedDossier(null);
                      setGuestName("");
                      setGuestContact("");
                    }}
                    className="px-6 py-3 border border-[#161412] text-xs uppercase tracking-[0.2em] hover:bg-[#161412] hover:text-[#FAF7F2] transition-colors cursor-pointer"
                  >
                    {lang === "en"
                      ? "Submit another request"
                      : "Оформить еще один запрос"}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="border-b border-[#E6DDD0] pb-4">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#6B6155]">
                    {lang === "en"
                      ? "Valmont & Fils Private Concierge"
                      : "Консьерж-служба Valmont & Fils"}
                  </p>
                  <h3 className="font-editorial text-3xl mt-1">
                    {lang === "en"
                      ? "Request a Private Presentation"
                      : "Запросить индивидуальный просмотр"}
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="model-select"
                      className="block text-[11px] uppercase tracking-[0.2em] text-[#6B6155] mb-2"
                    >
                      {lang === "en" ? "Reference of Interest" : "Интересующий калибр"}
                    </label>
                    <select
                      id="model-select"
                      value={selectedModel}
                      onChange={(e) => onChangeModel(e.target.value)}
                      className="w-full bg-[#FAF7F2] border border-[#D4CBB8] px-4 py-3 text-sm text-[#161412] focus:outline-none focus:border-[#C45C39]"
                    >
                      {timepieces.map((w) => (
                        <option key={w.id} value={w.name}>
                          {w.name} ({w.reference})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="salon-select"
                      className="block text-[11px] uppercase tracking-[0.2em] text-[#6B6155] mb-2"
                    >
                      {lang === "en" ? "Preferred Salon" : "Салон презентации"}
                    </label>
                    <select
                      id="salon-select"
                      value={selectedSalon}
                      onChange={(e) => setSelectedSalon(e.target.value)}
                      className="w-full bg-[#FAF7F2] border border-[#D4CBB8] px-4 py-3 text-sm text-[#161412] focus:outline-none focus:border-[#C45C39]"
                    >
                      {salons.map((s) => (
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
                      className="block text-[11px] uppercase tracking-[0.2em] text-[#6B6155] mb-2"
                    >
                      {lang === "en" ? "Full Name" : "Имя и фамилия"}
                    </label>
                    <input
                      id="guest-name"
                      type="text"
                      required
                      placeholder={
                        lang === "en" ? "Alexander Mercer" : "Александр Соколов"
                      }
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      className="w-full bg-[#FAF7F2] border border-[#D4CBB8] px-4 py-3 text-sm text-[#161412] placeholder:text-[#998F82] focus:outline-none focus:border-[#C45C39]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="guest-contact"
                      className="block text-[11px] uppercase tracking-[0.2em] text-[#6B6155] mb-2"
                    >
                      {lang === "en" ? "Phone or E-mail" : "Телефон или E-mail"}
                    </label>
                    <input
                      id="guest-contact"
                      type="text"
                      required
                      placeholder="+41 79 000 00 00"
                      value={guestContact}
                      onChange={(e) => setGuestContact(e.target.value)}
                      className="w-full bg-[#FAF7F2] border border-[#D4CBB8] px-4 py-3 text-sm text-[#161412] placeholder:text-[#998F82] focus:outline-none focus:border-[#C45C39]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="visit-date"
                    className="block text-[11px] uppercase tracking-[0.2em] text-[#6B6155] mb-2"
                  >
                    {lang === "en"
                      ? "Preferred Appointment Date"
                      : "Предпочтительная дата визита"}
                  </label>
                  <input
                    id="visit-date"
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full sm:w-64 bg-[#FAF7F2] border border-[#D4CBB8] px-4 py-3 text-sm text-[#161412] tabular-nums focus:outline-none focus:border-[#C45C39]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#6B6155] max-w-xs">
                    {lang === "en"
                      ? "Strict client discretion is guaranteed by the charter of Valmont & Fils."
                      : "Конфиденциальность обращения гарантируется уставом мануфактуры Valmont & Fils."}
                  </p>
                  <button
                    type="submit"
                    className="px-8 py-4 bg-[#11100E] text-[#FAF7F2] text-xs uppercase tracking-[0.22em] hover:bg-[#C45C39] transition-colors duration-500 cursor-pointer"
                  >
                    {lang === "en" ? "Submit Inquiry" : "Отправить запрос"}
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
