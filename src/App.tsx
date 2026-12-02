import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Instagram, MapPin, Menu, Scissors, X } from 'lucide-react';
import BookingModal from './components/BookingModal';
import { gallery, services, siteConfig } from './data/siteConfig';

const ScissorScene = lazy(() => import('./components/ScissorScene'));

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

function SectionLabel({ children }: { children: string }) {
  return <p className="section-label"><span />{children}</p>;
}

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = bookingOpen || lightbox !== null || menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [bookingOpen, lightbox, menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const openBooking = () => { closeMenu(); setBookingOpen(true); };
  const navLinks = [
    ['Início', '#inicio'], ['Serviços', '#servicos'], ['Galeria', '#galeria'], ['Sobre', '#sobre'], ['Contato', '#contato'],
  ];

  return (
    <div className="site-shell">
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <a className="brand" href="#inicio" aria-label={`${siteConfig.name} — início`} onClick={closeMenu}>
          <span className="brand-mark"><Scissors size={19} strokeWidth={1.5} /></span>
          <span className="brand-type"><strong>{siteConfig.name}</strong><small>BARBER STUDIO</small></span>
        </a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {navLinks.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
        </nav>
        <button className="header-book" onClick={openBooking}>Agendar horário <ArrowUpRight size={15} /></button>
        <button className="mobile-menu-button" onClick={() => setMenuOpen(true)} aria-label="Abrir menu"><Menu size={23} /></button>
      </header>

      <AnimatePresence>
        {menuOpen && <motion.div className="mobile-drawer" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
          <div className="drawer-head"><span>{siteConfig.name}</span><button onClick={closeMenu} aria-label="Fechar menu"><X /></button></div>
          <nav>{navLinks.map(([label, href], index) => <motion.a key={href} href={href} onClick={closeMenu} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }}>{`0${index + 1}`}<span>{label}</span><ArrowUpRight size={17} /></motion.a>)}</nav>
          <button className="button button-light drawer-book" onClick={openBooking}>Agendar horário <ArrowUpRight size={16} /></button>
        </motion.div>}
      </AnimatePresence>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-grain" />
          <div className="hero-copy">
            <motion.div initial="hidden" animate="visible" variants={reveal}>
              <SectionLabel>{siteConfig.eyebrow}</SectionLabel>
              <h1>{siteConfig.headline.split('\n').map((line, index) => <span key={line} className={index === 1 ? 'accent-line' : ''}>{line}</span>)}</h1>
              <p className="hero-subtitle">{siteConfig.subheadline}</p>
              <div className="hero-actions">
                <button className="button button-light" onClick={openBooking}>Agendar horário <ArrowUpRight size={16} /></button>
                <a className="text-link" href="#sobre">Conhecer a barbearia <span><ArrowRight size={15} /></span></a>
              </div>
            </motion.div>
            <div className="hero-bottom-note"><span className="note-line" /> <span>ATENÇÃO A CADA DETALHE</span></div>
          </div>
          <motion.div className="hero-art" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, delay: 0.2 }}>
            <div className="art-glow" />
            <Suspense fallback={<div className="scene-fallback"><Scissors size={80} strokeWidth={0.7} /></div>}>
              <ScissorScene />
            </Suspense>
            <div className="hero-spec-card hero-spec-card-top"><span>01 / TÉCNICA</span><strong>Precisão em cada movimento</strong></div>
            <div className="hero-spec-card hero-spec-card-bottom"><span>02 / IDENTIDADE</span><strong>Personalidade nos detalhes</strong></div>
            <div className="hero-art-caption"><span>FIG. 01</span><span>FERRAMENTAS DE PRECISÃO</span></div>
          </motion.div>
          <a className="scroll-indicator" href="#servicos"><span>SCROLL PARA EXPLORAR</span><ArrowDown size={15} /></a>
          <div className="hero-side-index">EST. — STUDIO / 001</div>
        </section>

        <section className="intro-strip">
          <p>O SEU ESTILO, <em>SEM ATALHOS.</em></p>
          <div className="intro-pillars" aria-label="Valores da experiência">
            <span><i>01</i><b>PRECISÃO</b></span>
            <span><i>02</i><b>CUIDADO</b></span>
            <span><i>03</i><b>PERSONALIDADE</b></span>
          </div>
        </section>

        <section className="services-section section-pad" id="servicos">
          <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={reveal}>
            <div><SectionLabel>O QUE FAZEMOS</SectionLabel><h2>O essencial.<br /><em>Feito com excelência.</em></h2></div>
            <p>Cada serviço é uma combinação de técnica, atenção e acabamento. Escolha sua experiência.</p>
          </motion.div>
          <div className="service-grid">
            {services.map((service, index) => <motion.article className="service-card" key={service.id} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={reveal} transition={{ delay: index * 0.09 }}>
              <div className="service-image-wrap"><img src={service.image} alt={`${service.name} — imagem ilustrativa`} loading="lazy" /><span className="service-number">0{index + 1}</span><span className="service-image-overlay" /></div>
              <div className="service-info"><div><h3>{service.name}</h3><p>{service.description}</p></div><span className="service-price">{service.priceLabel}</span></div>
              <button className="service-action" onClick={openBooking}>Agendar este serviço <ArrowUpRight size={16} /></button>
            </motion.article>)}
          </div>
          <p className="configuration-note">* Serviços, preços e durações ilustrativos. Personalize com as informações oficiais antes de publicar.</p>
        </section>

        <section className="manifesto-section" id="sobre">
          <div className="manifesto-image"><img src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1400&q=88" alt="Interior de barbearia, imagem ilustrativa" loading="lazy" /><span className="image-stamp">THE CRAFT<br />OF DETAIL</span></div>
          <motion.div className="manifesto-copy" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} variants={reveal}>
            <SectionLabel>MAIS SOBRE NÓS</SectionLabel>
            <h2>Tradição no cuidado.<br /><em>Personalidade no estilo.</em></h2>
            <p>Um espaço pensado para quem entende que estilo não é apenas aparência. É escolha, atitude e a confiança de sair daqui se sentindo bem.</p>
            <p className="manifesto-small">Nossa história, equipe e diferenciais serão apresentados aqui com as informações reais da barbearia.</p>
            <a className="text-link" href="#contato">Encontre a barbearia <span><ArrowRight size={15} /></span></a>
            <div className="manifesto-signature">{siteConfig.name}<span>ESTILO EM CADA DETALHE</span></div>
          </motion.div>
        </section>

        <section className="gallery-section section-pad" id="galeria">
          <motion.div className="section-heading gallery-heading" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
            <div><SectionLabel>TRABALHOS & AMBIENTE</SectionLabel><h2>Detalhes que<br /><em>falam por si.</em></h2></div>
            <p>Uma seleção visual para apresentar o estilo, os acabamentos e o ambiente da barbearia. Toque em uma imagem para ampliar.</p>
          </motion.div>
          <div className="gallery-grid">
            {gallery.map((image, index) => <motion.button className={`gallery-item gallery-item-${index + 1}`} key={image} onClick={() => setLightbox(index)} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} aria-label={`Ampliar imagem ${index + 1}`}>
              <img src={image} alt={`Trabalho de barbearia — imagem demonstrativa ${index + 1}`} loading="lazy" /><span className="gallery-hover"><span>VER IMAGEM</span><ArrowUpRight size={18} /></span>
            </motion.button>)}
          </div>
          <p className="configuration-note">* Fotografias demonstrativas. Substitua por imagens próprias e autorizadas antes da publicação.</p>
        </section>

        <section className="booking-banner">
          <div className="banner-mark"><Scissors size={26} strokeWidth={1.2} /></div>
          <div><SectionLabel>SEU PRÓXIMO VISUAL COMEÇA AQUI</SectionLabel><h2>Seu estilo merece<br /><em>um horário reservado.</em></h2></div>
          <button className="button button-light" onClick={openBooking}>Agendar agora <ArrowUpRight size={16} /></button>
          <span className="banner-watermark">BOOK<br />YOUR<br />TIME</span>
        </section>

        <section className="contact-section section-pad" id="contato">
          <div className="contact-main">
            <SectionLabel>VISITE-NOS</SectionLabel>
            <h2>Vamos cuidar<br /><em>do seu estilo.</em></h2>
            <p>Estamos preparando este espaço com as informações oficiais da barbearia.</p>
            <button className="button button-light" onClick={openBooking}>Agendar horário <ArrowUpRight size={16} /></button>
          </div>
          <div className="contact-details">
            <div className="contact-detail"><span>ENDEREÇO</span><p>{siteConfig.address || 'Endereço a configurar'}</p>{siteConfig.city && <small>{siteConfig.city}</small>}</div>
            <div className="contact-detail"><span>FUNCIONAMENTO</span><p>{siteConfig.businessHoursLabel}</p></div>
            <div className="contact-detail"><span>REDES SOCIAIS</span>{siteConfig.instagram ? <a href={siteConfig.instagram} target="_blank" rel="noreferrer"><Instagram size={16} /> Instagram <ArrowUpRight size={14} /></a> : <p>Perfil a configurar</p>}</div>
            <div className="contact-detail"><span>LOCALIZAÇÃO</span><p>{siteConfig.address ? 'Mapa pode ser ativado com o endereço confirmado.' : 'Mapa disponível após inserir o endereço.'}</p></div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#inicio"><span className="brand-mark"><Scissors size={19} strokeWidth={1.5} /></span><span className="brand-type"><strong>{siteConfig.name}</strong><small>BARBER STUDIO</small></span></a>
        <span className="footer-motto">PRECISÃO EM CADA DETALHE.</span>
        <a href="#inicio" className="back-top">VOLTAR AO TOPO <ArrowUpRight size={14} /></a>
        <small className="copyright">© {new Date().getFullYear()} {siteConfig.name}. Todos os direitos reservados.</small>
      </footer>

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
      <AnimatePresence>
        {lightbox !== null && <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightbox(null)}>
          <button className="lightbox-close" aria-label="Fechar imagem"><X size={22} /></button>
          <motion.img src={gallery[lightbox]} alt={`Imagem ampliada ${lightbox + 1}`} initial={{ scale: 0.96 }} animate={{ scale: 1 }} onClick={(event) => event.stopPropagation()} />
          <span className="lightbox-counter">0{lightbox + 1} / 0{gallery.length}</span>
        </motion.div>}
      </AnimatePresence>
      <a href="#contato" className="floating-contact" aria-label="Ir para contato"><MapPin size={18} /></a>
    </div>
  );
}
