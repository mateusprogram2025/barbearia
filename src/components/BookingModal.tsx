import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CalendarDays, Check, Clock3, Scissors, UserRound, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { services, siteConfig } from '../data/siteConfig';
import { createBooking, isBookingConfigured } from '../lib/booking';

type Props = { open: boolean; onClose: () => void };
type ResultState = 'idle' | 'demo' | 'success' | 'slot_taken' | 'error';

const professionals = [{ id: '', name: 'Profissional a definir' }];
const times = ['09:00', '09:45', '10:30', '11:15', '13:30', '14:15', '15:00', '15:45', '16:30', '17:15'];

export default function BookingModal({ open, onClose }: Props) {
  const [step, setStep] = useState(0);
  const [serviceId, setServiceId] = useState(services[0]?.id ?? '');
  const [professionalId, setProfessionalId] = useState(professionals[0].id);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [result, setResult] = useState<ResultState>('idle');
  const [loading, setLoading] = useState(false);

  const selectedService = services.find((item) => item.id === serviceId);
  const minDate = new Date().toLocaleDateString('en-CA');
  const canContinue = step === 0 ? Boolean(serviceId) : step === 1 ? Boolean(date && time) : step === 2 ? name.trim().length > 2 && phone.replace(/\D/g, '').length >= 10 : true;
  const formattedDate = useMemo(() => date ? new Date(`${date}T12:00:00`).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' }) : '', [date]);

  function resetAndClose() {
    setStep(0); setResult('idle'); setLoading(false); setDate(''); setTime(''); setName(''); setPhone('');
    onClose();
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!selectedService || !date || !time || !name.trim() || phone.replace(/\D/g, '').length < 10) return;

    if (!siteConfig.bookingEnabled || !isBookingConfigured || !professionalId) {
      setResult('demo');
      return;
    }

    setLoading(true);
    const start = new Date(`${date}T${time}:00`);
    const end = new Date(start.getTime() + selectedService.durationMinutes * 60_000);
    const response = await createBooking({
      serviceId,
      professionalId,
      customerName: name,
      customerPhone: phone,
      startsAt: start.toISOString(),
      endsAt: end.toISOString(),
    });
    setLoading(false);
    if (response.ok) setResult('success');
    else if (response.reason === 'slot_taken') setResult('slot_taken');
    else setResult('error');
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => event.target === event.currentTarget && resetAndClose()}>
          <motion.section className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title" initial={{ y: 28, opacity: 0, scale: 0.98 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 18, opacity: 0, scale: 0.98 }} transition={{ duration: 0.28 }}>
            <button className="modal-close" onClick={resetAndClose} aria-label="Fechar agendamento"><X size={19} /></button>
            {result === 'success' ? (
              <div className="booking-result">
                <span className="result-icon"><Check size={28} /></span>
                <p className="eyebrow">SOLICITAÇÃO REGISTRADA</p>
                <h2 id="booking-title">Recebemos seu pedido.</h2>
                <p>O registro foi salvo no sistema. A equipe ainda precisa confirmar a disponibilidade antes de considerar o horário definitivo.</p>
                <button className="button button-light" onClick={resetAndClose}>Concluir</button>
              </div>
            ) : result === 'demo' ? (
              <div className="booking-result">
                <span className="result-icon"><CalendarDays size={27} /></span>
                <p className="eyebrow">MODO DE APRESENTAÇÃO</p>
                <h2 id="booking-title">Seu agendamento está pronto para configurar.</h2>
                <p>Esta versão ainda não está conectada à agenda real da barbearia. Nenhum horário foi reservado ou enviado. Configure o Supabase e os profissionais para ativar as confirmações.</p>
                <button className="button button-light" onClick={resetAndClose}>Entendi</button>
              </div>
            ) : (
              <>
                <div className="modal-heading">
                  <p className="eyebrow">RESERVE SEU MOMENTO</p>
                  <h2 id="booking-title">Agende seu horário<span>.</span></h2>
                  <p>Escolha como quer ser atendido.</p>
                </div>
                <div className="booking-progress" aria-label={`Etapa ${step + 1} de 3`}>
                  {[0, 1, 2].map((item) => <span key={item} className={item <= step ? 'active' : ''} />)}
                </div>
                <form onSubmit={submit}>
                  {step === 0 && <div className="booking-step">
                    <label className="field-label"><Scissors size={15} /> ESCOLHA O SERVIÇO</label>
                    <div className="service-options">
                      {services.map((service) => <button type="button" key={service.id} className={`service-option ${serviceId === service.id ? 'selected' : ''}`} onClick={() => setServiceId(service.id)}>
                        <span><strong>{service.name}</strong><small>{service.priceLabel}</small></span><span className="option-radio" />
                      </button>)}
                    </div>
                    <label className="field-label"><UserRound size={15} /> PROFISSIONAL</label>
                    <select value={professionalId} onChange={(event) => setProfessionalId(event.target.value)} className="form-control">
                      {professionals.map((professional) => <option value={professional.id} key={professional.name}>{professional.name}</option>)}
                    </select>
                    <p className="form-note">Equipe e disponibilidade serão configuradas com os dados reais da barbearia.</p>
                  </div>}
                  {step === 1 && <div className="booking-step">
                    <label className="field-label"><CalendarDays size={15} /> ESCOLHA A DATA</label>
                    <input className="form-control" type="date" min={minDate} value={date} onChange={(event) => { setDate(event.target.value); setTime(''); }} required />
                    <label className="field-label time-label"><Clock3 size={15} /> HORÁRIO</label>
                    <div className="time-grid">{times.map((slot) => <button type="button" key={slot} onClick={() => setTime(slot)} className={`time-option ${time === slot ? 'selected' : ''}`}>{slot}</button>)}</div>
                    <p className="form-note">Horários ilustrativos nesta prévia. A disponibilidade real depende da agenda conectada.</p>
                  </div>}
                  {step === 2 && <div className="booking-step">
                    <label className="field-label">SEUS DADOS</label>
                    <input className="form-control" placeholder="Nome completo" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" required />
                    <input className="form-control" placeholder="WhatsApp com DDD" value={phone} onChange={(event) => setPhone(event.target.value)} inputMode="tel" autoComplete="tel" required />
                    <div className="booking-summary">
                      <span>RESUMO</span>
                      <div><strong>{selectedService?.name}</strong><small>{selectedService?.priceLabel}</small></div>
                      <div><strong>{formattedDate} · {time}</strong><small>{professionals.find((p) => p.id === professionalId)?.name}</small></div>
                    </div>
                  </div>}
                  {result === 'slot_taken' && <p className="form-error">Esse horário acabou de ser ocupado. Volte e escolha outro.</p>}
                  {result === 'error' && <p className="form-error">Não foi possível registrar o pedido. Confira a conexão e tente novamente.</p>}
                  <div className="modal-actions">
                    {step > 0 && <button type="button" className="button button-quiet" onClick={() => setStep((current) => current - 1)}><ArrowLeft size={16} /> Voltar</button>}
                    {step < 2 ? <button type="button" className="button button-light" disabled={!canContinue} onClick={() => setStep((current) => current + 1)}>Continuar <ArrowRight size={16} /></button> : <button type="submit" className="button button-light" disabled={!canContinue || loading}>{loading ? 'Enviando...' : 'Finalizar solicitação'} <ArrowRight size={16} /></button>}
                  </div>
                </form>
              </>
            )}
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
