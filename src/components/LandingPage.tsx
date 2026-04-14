import React from 'react';
import { motion } from 'motion/react';
import { 
  Menu, X, Phone, Calendar, User, LayoutDashboard, 
  Package, CheckCircle2, PlayCircle, Verified, 
  ArrowRight, Shield, Activity, Heart, Stethoscope,
  Facebook, Instagram, Twitter, MapPin, Mail
} from 'lucide-react';

const Dentistry = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2c-4 0-7 3-7 7 0 4 3 7 7 7s7-3 7-7c0-4-3-7-7-7z" />
    <path d="M12 16v6" />
    <path d="M8 22h8" />
    <path d="M9 9h6" />
  </svg>
);

export default function LandingPage({ onNavigate }: { onNavigate: (view: any) => void }) {
  return (
    <div className="bg-white text-[#0d141b] font-sans antialiased overflow-x-hidden">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('landing')}>
            <div className="flex items-center justify-center size-10 rounded-full bg-blue-500/10 text-blue-500">
              <Dentistry />
            </div>
            <h2 className="text-xl font-bold tracking-tight">Aurora Dental</h2>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <a className="text-sm font-medium hover:text-blue-500 transition-colors" href="#services">Servicios</a>
            <a className="text-sm font-medium hover:text-blue-500 transition-colors" href="#specialists">Especialistas</a>
            <a className="text-sm font-medium hover:text-blue-500 transition-colors" href="#about">Nosotros</a>
            <a className="text-sm font-medium hover:text-blue-500 transition-colors" href="#prevention">Prevención</a>
          </nav>

          <div className="flex gap-3">
            <button 
              onClick={() => onNavigate('login')}
              className="hidden sm:flex h-10 items-center justify-center rounded-lg border border-slate-200 px-4 text-sm font-bold hover:bg-slate-50 transition-colors"
            >
              Iniciar Sesión
            </button>
            <button 
              onClick={() => onNavigate('booking')}
              className="flex h-10 items-center justify-center rounded-lg bg-blue-500 px-5 text-white text-sm font-bold hover:bg-blue-600 transition-colors shadow-sm shadow-blue-500/20"
            >
              Agendar Cita
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-blue-50/50 to-white">
        <div className="absolute -top-40 -right-40 size-96 rounded-full bg-emerald-500/10 blur-3xl"></div>
        <div className="absolute top-20 -left-20 size-72 rounded-full bg-blue-500/5 blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col gap-6 lg:w-1/2 z-10"
            >
              <div className="inline-flex w-fit items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 border border-emerald-100">
                <Verified className="size-4" />
                <span>Nueva tecnología sin dolor disponible</span>
              </div>
              <h1 className="text-4xl lg:text-6xl font-black leading-[1.1] tracking-tight">
                Sonrisas saludables,<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-emerald-500">vidas brillantes.</span>
              </h1>
              <p className="text-lg text-slate-500 max-w-lg leading-relaxed">
                Odontología moderna con precios transparentes y atención personalizada. Descubre una experiencia dental diseñada para tu tranquilidad y bienestar.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-2">
                <button 
                  onClick={() => onNavigate('booking')}
                  className="flex h-12 items-center justify-center rounded-lg bg-blue-500 px-8 text-white text-base font-bold hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/25"
                >
                  Solicita tu valoración
                </button>
                <a 
                  href="#about"
                  className="flex h-12 items-center justify-center rounded-lg border border-slate-200 bg-white px-6 text-base font-bold hover:bg-slate-50 transition-colors"
                >
                  <PlayCircle className="mr-2 text-blue-500" />
                  Conoce la clínica
                </a>
              </div>
              <div className="flex items-center gap-4 mt-6 text-sm text-slate-500">
                <div className="flex -space-x-3">
                  {[1,2,3].map(i => (
                    <img 
                      key={i}
                      alt="Patient" 
                      className="size-10 rounded-full border-2 border-white object-cover" 
                      src={`https://picsum.photos/seed/patient${i}/100/100`}
                    />
                  ))}
                </div>
                <p>+2,000 Pacientes felices</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative lg:w-1/2 w-full flex justify-center lg:justify-end"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-blue-900/10">
                <img 
                  alt="Clinic" 
                  className="object-cover w-full h-auto max-h-[500px] lg:max-h-[600px] aspect-[4/3] lg:aspect-square rounded-2xl" 
                  src="https://picsum.photos/seed/clinic/800/800"
                />
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-slate-100 flex items-center gap-4">
                  <div className="size-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                    <Shield className="size-6" />
                  </div>
                  <div>
                    <p className="font-bold">Certificación ISO 9001</p>
                    <p className="text-xs text-slate-500">Estándares internacionales de higiene</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white" id="about">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-black mb-4 tracking-tight">Experiencia dental redefinida</h2>
            <p className="text-slate-500 text-lg">Combinamos tecnología de punta con un ambiente relajante para que tu visita al dentista sea algo que esperas, no que temes.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Activity />, title: 'Tecnología sin dolor', desc: 'Utilizamos láseres dentales y anestesia computarizada para tratamientos mínimamente invasivos.' },
              { icon: <CheckCircle2 />, title: 'Precios Transparentes', desc: 'Sin costos ocultos ni sorpresas. Te entregamos un presupuesto detallado antes de iniciar.' },
              { icon: <User />, title: 'Expertos Certificados', desc: 'Un equipo multidisciplinario de especialistas con años de experiencia académica y clínica.' }
            ].map((f, i) => (
              <div key={i} className="group p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-500/20 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300">
                <div className="size-14 rounded-xl bg-blue-100 text-blue-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {f.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-slate-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-slate-50" id="services">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <span className="text-blue-500 font-bold tracking-wider uppercase text-sm">Nuestros Tratamientos</span>
              <h2 className="text-3xl md:text-4xl font-black mt-2 tracking-tight">Precios claros, resultados brillantes</h2>
            </div>
            <a className="text-blue-500 font-bold hover:text-blue-600 flex items-center gap-1 group" href="#all-services">
              Ver lista completa
              <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Limpieza Dental', price: '$50', desc: 'Eliminación profunda de sarro y pulido para prevenir enfermedades.', img: 'cleaning' },
              { title: 'Blanqueamiento', price: '$150', desc: 'Tecnología LED para aclarar hasta 3 tonos en una sola sesión.', img: 'whitening' },
              { title: 'Ortodoncia', price: '$80/mes', desc: 'Brackets tradicionales o alineadores invisibles para tu sonrisa.', img: 'ortho' },
              { title: 'Implantes', price: 'Cotizar', desc: 'Soluciones permanentes y naturales para recuperar tu masticación.', img: 'implant' }
            ].map((s, i) => (
              <div key={i} className="flex flex-col bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 group">
                <div className="h-48 overflow-hidden">
                  <img alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={`https://picsum.photos/seed/${s.img}/400/300`} />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold">{s.title}</h3>
                    <div className="bg-blue-50 text-blue-500 px-2 py-1 rounded text-xs font-bold">{s.price}</div>
                  </div>
                  <p className="text-slate-500 text-sm mb-4">{s.desc}</p>
                  <button 
                    onClick={() => onNavigate('booking')}
                    className="w-full py-2 mt-auto rounded-lg border border-blue-500 text-blue-500 font-bold text-sm hover:bg-blue-500 hover:text-white transition-colors"
                  >
                    Agendar Cita
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialists Section */}
      <section className="py-24 bg-white" id="specialists">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-blue-500 font-bold tracking-wider uppercase text-sm">Nuestro Equipo</span>
            <h2 className="text-3xl md:text-4xl font-black mt-2 mb-4 tracking-tight">Especialistas de clase mundial</h2>
            <p className="text-slate-500 text-lg">Contamos con profesionales altamente calificados en cada área de la odontología moderna.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Dr. Ricardo Mendoza', role: 'Implantología y Estética', img: 'doc1' },
              { name: 'Dra. Elena Vargas', role: 'Ortodoncia Avanzada', img: 'doc2' },
              { name: 'Dr. Carlos Ruiz', role: 'Endodoncia Microscópica', img: 'doc3' },
              { name: 'Dra. Sofía Luna', role: 'Odontopediatría', img: 'doc4' }
            ].map((doc, i) => (
              <div key={i} className="group flex flex-col items-center text-center">
                <div className="relative size-48 mb-6 rounded-2xl overflow-hidden shadow-lg group-hover:shadow-blue-500/10 transition-all">
                  <img 
                    alt={doc.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    src={`https://picsum.photos/seed/${doc.img}/400/400`}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <h3 className="text-xl font-bold text-slate-900">{doc.name}</h3>
                <p className="text-blue-500 font-medium text-sm">{doc.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prevention Section */}
      <section className="py-24 bg-slate-50" id="prevention">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <span className="text-emerald-500 font-bold tracking-wider uppercase text-sm">Salud Preventiva</span>
              <h2 className="text-3xl md:text-4xl font-black mt-2 mb-6 tracking-tight">La prevención es el mejor tratamiento</h2>
              <div className="space-y-6">
                {[
                  { title: 'Revisiones Semestrales', desc: 'Detectamos problemas antes de que se conviertan en emergencias dolorosas y costosas.' },
                  { title: 'Higiene Profesional', desc: 'Eliminamos la placa bacteriana que el cepillado diario no puede alcanzar.' },
                  { title: 'Educación Dental', desc: 'Te enseñamos las mejores técnicas de cuidado en casa para mantener tu sonrisa brillante.' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="size-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-1">
                      <CheckCircle2 className="size-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{item.title}</h4>
                      <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => onNavigate('booking')}
                className="mt-10 flex h-12 items-center justify-center rounded-lg bg-emerald-500 px-8 text-white text-base font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/25"
              >
                Agendar chequeo preventivo
              </button>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="absolute -inset-4 bg-emerald-500/10 rounded-3xl blur-2xl"></div>
              <img 
                alt="Prevention" 
                className="relative rounded-2xl shadow-xl w-full object-cover aspect-video" 
                src="https://picsum.photos/seed/prevention-dental/800/450"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* All Services Section */}
      <section className="py-24 bg-white" id="all-services">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-black mb-4 tracking-tight">Catálogo Completo de Servicios</h2>
            <p className="text-slate-500 text-lg">Soluciones integrales para cada necesidad de salud y estética dental.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-8">
            {[
              { cat: 'Odontología General', items: ['Limpieza ultrasónica', 'Resinas estéticas', 'Extracciones simples', 'Selladores dentales'] },
              { cat: 'Especialidades', items: ['Endodoncia rotatoria', 'Periodoncia (encías)', 'Cirugía de cordales', 'Rehabilitación oral'] },
              { cat: 'Estética y Ortodoncia', items: ['Diseño de sonrisa', 'Carillas de porcelana', 'Invisalign', 'Blanqueamiento láser'] }
            ].map((cat, i) => (
              <div key={i} className="p-8 rounded-2xl border border-slate-100 bg-slate-50/50">
                <h3 className="text-xl font-bold mb-6 text-blue-500">{cat.cat}</h3>
                <ul className="space-y-4">
                  {cat.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-3 text-slate-600 font-medium">
                      <div className="size-1.5 rounded-full bg-blue-400"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-blue-500 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 lg:px-8 relative z-10 text-center text-white">
          <Heart className="size-16 mx-auto mb-6 text-white/80" />
          <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight">Tu salud comienza por tu boca</h2>
          <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Estudios recientes vinculan la salud dental con el bienestar general del corazón y el sistema inmunológico. No esperes a tener dolor para visitarnos.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={() => onNavigate('booking')}
              className="bg-white text-blue-500 px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition-colors shadow-lg"
            >
              Reservar chequeo preventivo
            </button>
            <a 
              href="#prevention"
              className="inline-flex items-center justify-center bg-transparent border border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white/10 transition-colors"
            >
              Leer más sobre prevención
            </a>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <p className="text-center text-slate-400 text-sm font-bold uppercase tracking-widest mb-8">Confían en nosotros</p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {['Seguros Monterrey', 'GNP Médica', 'AXA Salud', 'MetLife'].map(brand => (
              <div key={brand} className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <Shield className="size-5" /> {brand}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <div className="flex items-center justify-center size-8 rounded-full bg-blue-500 text-white">
                  <Dentistry />
                </div>
                <h3 className="text-xl font-bold">Aurora Dental</h3>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Transformando la odontología en una experiencia positiva, accesible y de alta calidad para todos.
              </p>
              <div className="flex gap-4 mt-2">
                <Facebook className="size-5 text-slate-400 hover:text-blue-500 cursor-pointer" />
                <Instagram className="size-5 text-slate-400 hover:text-pink-500 cursor-pointer" />
                <Twitter className="size-5 text-slate-400 hover:text-blue-400 cursor-pointer" />
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">Clínica</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a className="hover:text-blue-500 transition-colors" href="#">Nosotros</a></li>
                <li><a className="hover:text-blue-500 transition-colors" href="#">Especialistas</a></li>
                <li><a className="hover:text-blue-500 transition-colors" href="#">Testimonios</a></li>
                <li><a className="hover:text-blue-500 transition-colors" href="#">Blog de Salud</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">Tratamientos</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a className="hover:text-blue-500 transition-colors" href="#">Ortodoncia Invisible</a></li>
                <li><a className="hover:text-blue-500 transition-colors" href="#">Implantes Dentales</a></li>
                <li><a className="hover:text-blue-500 transition-colors" href="#">Odontopediatría</a></li>
                <li><a className="hover:text-blue-500 transition-colors" href="#">Urgencias 24h</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">Contacto</h4>
              <ul className="space-y-3 text-slate-400 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="size-5 text-blue-500 shrink-0" />
                  <span>Av. Reforma 222, Piso 8<br/>Ciudad de México, CDMX</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="size-5 text-blue-500 shrink-0" />
                  <span>(55) 1234-5678</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="size-5 text-blue-500 shrink-0" />
                  <span>contacto@auroradental.mx</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
            <p>© 2024 Aurora Dental Clinic. Todos los derechos reservados.</p>
            <div className="flex gap-6">
              <a className="hover:text-slate-300" href="#">Aviso de Privacidad</a>
              <a className="hover:text-slate-300" href="#">Términos y Condiciones</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
