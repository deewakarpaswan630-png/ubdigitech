import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, MapPin, MessageCircle, Phone } from 'lucide-react';
import { HOSPITAL_INFO, Language, SERVICES, UI_COPY } from '../data/content';

interface AppointmentSectionProps {
  lang: Language;
  selectedServiceId: string;
  onServiceChange: (serviceId: string) => void;
}

type PreferredDay = 'today' | 'tomorrow' | 'thisWeek';

interface SubmittedRequest {
  patientName: string;
  phone: string;
  serviceTitle: string;
  dayLabel: string;
  notes: string;
  whatsappUrl: string;
}

export function AppointmentSection({
  lang,
  selectedServiceId,
  onServiceChange,
}: AppointmentSectionProps) {
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDay, setPreferredDay] = useState<PreferredDay>('today');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [submitted, setSubmitted] = useState<SubmittedRequest | null>(null);

  useEffect(() => {
    // Clear confirmation state when a user picks a different service from the list above
    if (submitted) {
      setSubmitted(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedServiceId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedName = patientName.trim();
    const cleanedPhone = phone.replace(/\D/g, '');
    const nextErrors: { name?: string; phone?: string } = {};

    if (cleanedName.length < 2) {
      nextErrors.name = UI_COPY.contact.errorName[lang];
    }
    if (!/^[6-9]\d{9}$/.test(cleanedPhone)) {
      nextErrors.phone = UI_COPY.contact.errorPhone[lang];
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const serviceObj = SERVICES.find((s) => s.id === selectedServiceId) ?? SERVICES[0];
    const serviceTitle = serviceObj.title[lang];
    const dayLabel = UI_COPY.contact.dayOptions[preferredDay][lang];
    const cleanedNotes = notes.trim();

    const lines =
      lang === 'en'
        ? [
            'Hello Sri Siddhi Netralaya,',
            'I would like to request an eye care appointment:',
            `Patient Name: ${cleanedName}`,
            `Mobile: ${cleanedPhone}`,
            `Service: ${serviceTitle}`,
            `Preferred Day: ${dayLabel}`,
            ...(cleanedNotes ? [`Notes: ${cleanedNotes}`] : []),
          ]
        : [
            'नमस्ते श्री सिद्धि नेत्रालय,',
            'मैं नेत्र जांच के लिए अपॉइंटमेंट लेना चाहता/चाहती हूँ:',
            `मरीज का नाम: ${cleanedName}`,
            `मोबाइल नंबर: ${cleanedPhone}`,
            `सेवा: ${serviceTitle}`,
            `संभावित दिन: ${dayLabel}`,
            ...(cleanedNotes ? [`विवरण: ${cleanedNotes}`] : []),
          ];

    const whatsappUrl = `https://wa.me/91${HOSPITAL_INFO.primaryPhone}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;

    setSubmitted({
      patientName: cleanedName,
      phone: cleanedPhone,
      serviceTitle,
      dayLabel,
      notes: cleanedNotes,
      whatsappUrl,
    });
  };

  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-24 bg-[#F1F5F9]/70 border-t border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F172A]">
            {UI_COPY.contact.heading[lang]}
          </h2>
          <p className="mt-4 text-base text-[#475569] leading-relaxed">
            {UI_COPY.contact.subheading[lang]}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Appointment Form */}
          <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            {submitted ? (
              <div className="flex flex-col h-full justify-between gap-8">
                <div>
                  <div className="inline-flex items-center gap-2 text-[#0B4F9E] font-semibold text-sm mb-3">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    <span>{UI_COPY.contact.successTitle[lang]}</span>
                  </div>
                  <p className="text-base text-[#475569] leading-relaxed">
                    {UI_COPY.contact.successBody[lang]}
                  </p>

                  <dl className="mt-6 border-t border-[#E2E8F0] divide-y divide-[#E2E8F0] text-sm">
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#64748B]">{UI_COPY.contact.nameLabel[lang]}</dt>
                      <dd className="font-medium text-[#0F172A] text-right">
                        {submitted.patientName}
                      </dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#64748B]">{UI_COPY.contact.phoneLabel[lang]}</dt>
                      <dd className="font-medium text-[#0F172A] tabular-nums text-right">
                        {submitted.phone}
                      </dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#64748B]">{UI_COPY.contact.serviceLabel[lang]}</dt>
                      <dd className="font-medium text-[#0F172A] text-right">
                        {submitted.serviceTitle}
                      </dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#64748B]">{UI_COPY.contact.dayLabel[lang]}</dt>
                      <dd className="font-medium text-[#0F172A] text-right">
                        {submitted.dayLabel}
                      </dd>
                    </div>
                    {submitted.notes && (
                      <div className="py-3 flex justify-between gap-4">
                        <dt className="text-[#64748B]">
                          {lang === 'en' ? 'Symptoms' : 'विवरण'}
                        </dt>
                        <dd className="font-medium text-[#0F172A] text-right max-w-xs">
                          {submitted.notes}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={submitted.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>{UI_COPY.contact.openWhatsappBtn[lang]}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[#0F172A] bg-[#F1F5F9] hover:bg-[#E2E8F0] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {UI_COPY.contact.newRequestBtn[lang]}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <h3 className="text-lg font-semibold text-[#0F172A]">
                  {UI_COPY.contact.formTitle[lang]}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="block text-sm font-medium text-[#0F172A] mb-1.5"
                    >
                      {UI_COPY.contact.nameLabel[lang]}
                    </label>
                    <input
                      id="patient-name"
                      type="text"
                      value={patientName}
                      onChange={(e) => {
                        setPatientName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder={UI_COPY.contact.namePlaceholder[lang]}
                      className="w-full px-3.5 py-2.5 text-sm text-[#0F172A] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg focus:bg-white focus:border-[#0B4F9E] focus:outline-none transition-colors"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs font-medium text-[#B91C1C]" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="patient-phone"
                      className="block text-sm font-medium text-[#0F172A] mb-1.5"
                    >
                      {UI_COPY.contact.phoneLabel[lang]}
                    </label>
                    <input
                      id="patient-phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={phone}
                      onChange={(e) => {
                        const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
                        setPhone(digits);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder={UI_COPY.contact.phonePlaceholder[lang]}
                      className="w-full px-3.5 py-2.5 text-sm text-[#0F172A] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg tabular-nums focus:bg-white focus:border-[#0B4F9E] focus:outline-none transition-colors"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs font-medium text-[#B91C1C]" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="service-select"
                      className="block text-sm font-medium text-[#0F172A] mb-1.5"
                    >
                      {UI_COPY.contact.serviceLabel[lang]}
                    </label>
                    <select
                      id="service-select"
                      value={selectedServiceId}
                      onChange={(e) => onServiceChange(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-[#0F172A] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg focus:bg-white focus:border-[#0B4F9E] focus:outline-none transition-colors"
                    >
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.title[lang]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="day-select"
                      className="block text-sm font-medium text-[#0F172A] mb-1.5"
                    >
                      {UI_COPY.contact.dayLabel[lang]}
                    </label>
                    <select
                      id="day-select"
                      value={preferredDay}
                      onChange={(e) => setPreferredDay(e.target.value as PreferredDay)}
                      className="w-full px-3.5 py-2.5 text-sm text-[#0F172A] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg focus:bg-white focus:border-[#0B4F9E] focus:outline-none transition-colors"
                    >
                      <option value="today">{UI_COPY.contact.dayOptions.today[lang]}</option>
                      <option value="tomorrow">{UI_COPY.contact.dayOptions.tomorrow[lang]}</option>
                      <option value="thisWeek">{UI_COPY.contact.dayOptions.thisWeek[lang]}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="visit-notes"
                    className="block text-sm font-medium text-[#0F172A] mb-1.5"
                  >
                    {UI_COPY.contact.notesLabel[lang]}
                  </label>
                  <textarea
                    id="visit-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={UI_COPY.contact.notesPlaceholder[lang]}
                    className="w-full px-3.5 py-2.5 text-sm text-[#0F172A] bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg focus:bg-white focus:border-[#0B4F9E] focus:outline-none transition-colors resize-none"
                  />
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B4F9E] hover:bg-[#093E7E] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>{UI_COPY.contact.submitBtn[lang]}</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Direct Contact Info Panel */}
          <div className="lg:col-span-5 bg-[#0F172A] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-8">
            <div className="space-y-8">
              <h3 className="text-lg font-semibold tracking-wide">
                {UI_COPY.contact.directCardTitle[lang]}
              </h3>

              {/* Phone Numbers */}
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#94A3B8] mb-3">
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{UI_COPY.contact.phonesLabel[lang]}</span>
                </div>
                <div className="space-y-3">
                  <a
                    href={`tel:+91${HOSPITAL_INFO.primaryPhone}`}
                    className="flex items-center justify-between py-2.5 border-b border-white/15 hover:border-white/40 transition-colors tabular-nums text-xl font-semibold tracking-tight"
                  >
                    <span>{HOSPITAL_INFO.primaryPhoneFormatted}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#93C5FD]" aria-hidden="true" />
                  </a>
                  <a
                    href={`tel:+91${HOSPITAL_INFO.secondaryPhone}`}
                    className="flex items-center justify-between py-2.5 border-b border-white/15 hover:border-white/40 transition-colors tabular-nums text-xl font-semibold tracking-tight"
                  >
                    <span>{HOSPITAL_INFO.secondaryPhoneFormatted}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#93C5FD]" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Address */}
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#94A3B8] mb-2">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{UI_COPY.contact.addressLabel[lang]}</span>
                </div>
                <p className="text-sm sm:text-base leading-relaxed text-[#E2E8F0]">
                  {lang === 'en' ? HOSPITAL_INFO.addressEn : HOSPITAL_INFO.addressHi}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                  {lang === 'en' ? HOSPITAL_INFO.addressHi : HOSPITAL_INFO.addressEn}
                </p>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/15">
              <p className="text-xs leading-relaxed text-[#CBD5E1]">
                {UI_COPY.contact.timingsNote[lang]}
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/91${HOSPITAL_INFO.primaryPhone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0F172A] bg-white hover:bg-[#E2E8F0] rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={HOSPITAL_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium text-white border border-white/25 hover:border-white/60 rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>{UI_COPY.contact.directionsBtn[lang]}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
