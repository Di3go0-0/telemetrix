import { Link } from 'react-router';
import { ThemeToggle } from '../../Components/ThemeToggle';
import { Logo } from '../../Components/Logo';
import { PRICING, INSTALLATION_INFO, ADDON_INFO } from '../../Data';
import { formatCurrency } from '../../Utils';
import styles from './Landing.module.css';

const services = [
  {
    icon: '📡',
    title: 'Telecomunicaciones',
    description: 'Monitoreo integral de torres, estaciones base y shelters. Sensores de ambiente, energia, estructura, seguridad y estado de equipos en tiempo real.',
    highlight: true,
  },
  {
    icon: '🐟',
    title: 'Piscifactorias',
    description: 'Control de calidad de agua, oxigeno, temperatura y pH. Con plan Premium accede a reportes AI con recomendaciones de optimizacion.',
    highlight: false,
  },
  {
    icon: '🏭',
    title: 'Industria & Mas',
    description: 'Nuestra plataforma se adapta a cualquier sector. Agricultura, mineria, energia renovable. Cada solucion es a medida del cliente.',
    highlight: false,
  },
];

const features = [
  { icon: '⚡', title: 'Tiempo Real', desc: 'Datos actualizados cada segundo desde tus sensores IoT' },
  { icon: '🔔', title: 'Alertas Inteligentes', desc: 'Notificaciones instantaneas cuando algo requiere atencion' },
  { icon: '📊', title: 'Dashboards', desc: 'Visualizaciones claras y accionables de toda tu operacion' },
  { icon: '🤖', title: 'AI Premium', desc: 'Analisis con inteligencia artificial y recomendaciones de optimizacion' },
  { icon: '🔧', title: 'Mantenimiento Predictivo', desc: 'Anticipa fallos antes de que ocurran y reduce costos' },
  { icon: '📱', title: 'Responsive', desc: 'Accede desde cualquier dispositivo, en cualquier momento' },
];

export const Landing = () => {
  return (
    <div className={styles.landing}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.brand}>
            <span className={styles.logo}><Logo size={20} /></span>
            <span className={styles.brandName}>Telemetrix</span>
          </div>
          <div className={styles.headerRight}>
            <ThemeToggle />
            <Link to="/login" className={styles.loginBtn}>Iniciar Sesion</Link>
          </div>
        </div>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.heroBadge}>Monitoreo IoT + Inteligencia Artificial</span>
          <h1 className={styles.heroTitle}>
            Monitoreo inteligente de<br />
            <span className={styles.heroAccent}>infraestructura en tiempo real</span>
          </h1>
          <p className={styles.heroDesc}>
            Instalamos sensores IoT en tu infraestructura y te damos una plataforma
            para anticipar fallos, optimizar mantenimiento y mejorar la continuidad
            de tu operacion. Enfocados en telecomunicaciones, con expansion a
            piscifactorias y abiertos a cualquier sector.
          </p>
          <div className={styles.heroCtas}>
            <Link to="/login" className={styles.ctaPrimary}>Acceder a la Plataforma</Link>
            <a href="#pricing" className={styles.ctaSecondary}>Ver Planes</a>
          </div>
          <div className={styles.heroStats}>
            <div className={styles.heroStat}>
              <span className={styles.heroStatValue}>99.7%</span>
              <span className={styles.heroStatLabel}>Uptime promedio</span>
            </div>
            <div className={styles.heroStat}>
              <span className={styles.heroStatValue}>24/7</span>
              <span className={styles.heroStatLabel}>Monitoreo continuo</span>
            </div>
            <div className={styles.heroStat}>
              <span className={styles.heroStatValue}>-40%</span>
              <span className={styles.heroStatLabel}>Costos de mantenimiento</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.services} id="services">
        <div className={styles.sectionContent}>
          <h2 className={styles.sectionTitle}>Nuestros Servicios</h2>
          <p className={styles.sectionSubtitle}>Cada solucion se diseña a medida segun las necesidades de tu operacion</p>
          <div className={styles.servicesGrid}>
            {services.map((s) => (
              <div key={s.title} className={`${styles.serviceCard} ${s.highlight ? styles.serviceHighlight : ''}`}>
                <span className={styles.serviceIcon}>{s.icon}</span>
                <h3 className={styles.serviceTitle}>{s.title}</h3>
                <p className={styles.serviceDesc}>{s.description}</p>
                {s.highlight && <span className={styles.serviceBadge}>Servicio Principal</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.features}>
        <div className={styles.sectionContent}>
          <h2 className={styles.sectionTitle}>Lo que incluye la plataforma</h2>
          <div className={styles.featuresGrid}>
            {features.map((f) => (
              <div key={f.title} className={styles.featureCard}>
                <span className={styles.featureIcon}>{f.icon}</span>
                <h4 className={styles.featureTitle}>{f.title}</h4>
                <p className={styles.featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.validation}>
        <div className={styles.sectionContent}>
          <div className={styles.validationContent}>
            <span className={styles.validationLabel}>Respaldado por</span>
            <div className={styles.validationBadges}>
              <div className={styles.validationBadge}>
                <span className={styles.validationIcon}>🎓</span>
                Universidad Tecnologica de Pereira (UTP)
              </div>
              <div className={styles.validationBadge}>
                <span className={styles.validationIcon}>🔬</span>
                Proyecto I+D+i
              </div>
              <div className={styles.validationBadge}>
                <span className={styles.validationIcon}>✓</span>
                Algoritmos AI validados academicamente
              </div>
              <div className={styles.validationBadge}>
                <span className={styles.validationIcon}>📊</span>
                Precision certificada
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.howItWorks}>
        <div className={styles.sectionContent}>
          <h2 className={styles.sectionTitle}>Como funciona</h2>
          <div className={styles.stepsGrid}>
            <div className={styles.step}>
              <span className={styles.stepNumber}>1</span>
              <h4>Evaluacion</h4>
              <p>Visitamos tu sitio, evaluamos tu infraestructura y disenamos la solucion a medida</p>
            </div>
            <div className={styles.step}>
              <span className={styles.stepNumber}>2</span>
              <h4>Instalacion</h4>
              <p>Instalamos los sensores IoT. El costo de instalacion se cobra mes a mes durante 12 meses</p>
            </div>
            <div className={styles.step}>
              <span className={styles.stepNumber}>3</span>
              <h4>Monitoreo</h4>
              <p>Accedes a tu dashboard personalizado con datos en tiempo real, alertas y reportes</p>
            </div>
            <div className={styles.step}>
              <span className={styles.stepNumber}>4</span>
              <h4>Optimizacion</h4>
              <p>Con el plan Premium, recibis analisis AI mensuales con recomendaciones para maximizar tu operacion</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.pricing} id="pricing">
        <div className={styles.sectionContent}>
          <h2 className={styles.sectionTitle}>Planes</h2>
          <p className={styles.sectionSubtitle}>Contrato anual. Instalacion de dispositivos desde {formatCurrency(INSTALLATION_INFO.withoutDevices)} pagados en {INSTALLATION_INFO.installments} cuotas (solo primer año). Descuentos por multiples instalaciones.</p>
          <div className={styles.pricingGrid}>
            <div className={`${styles.pricingCard} ${styles.pricingFeatured}`}>
              <span className={styles.pricingBadge}>Plan Base</span>
              <span className={styles.pricingPlan}>Monitoreo</span>
              <div className={styles.pricingPrice}>
                <span className={styles.priceValue}>{formatCurrency(PRICING.platformMonthly)}</span>
                <span className={styles.priceUnit}>/mes</span>
              </div>
              <ul className={styles.pricingFeatures}>
                <li>Instalacion de dispositivos en infraestructura</li>
                <li>Plataforma de monitoreo 24/7</li>
                <li>Dashboard personalizado</li>
                <li>Alertas y notificaciones</li>
                <li>Soporte tecnico de dispositivos IoT (segun garantia)</li>
                <li>Precio fijo sin importar cantidad de antenas/estanques</li>
              </ul>
              <Link to="/login" className={styles.pricingCtaFeatured}>Comenzar</Link>
            </div>
            <div className={styles.pricingCard}>
              <span className={styles.pricingPlan}>Add-on AI</span>
              <div className={styles.pricingPrice}>
                <span className={styles.priceFrom}>+</span>
                <span className={styles.priceValue}>{formatCurrency(PRICING.aiMonthly)}</span>
                <span className={styles.priceUnit}>/mes</span>
              </div>
              <ul className={styles.pricingFeatures}>
                <li>Reportes AI mensuales</li>
                <li>Predicciones inteligentes</li>
                <li>Recomendaciones de optimizacion</li>
                <li>Analisis de recursos</li>
              </ul>
              <Link to="/login" className={styles.pricingCta}>Agregar AI</Link>
            </div>
            <div className={styles.pricingCard}>
              <span className={styles.pricingPlan}>Add-on Mantenimiento</span>
              <div className={styles.pricingPrice}>
                <span className={styles.priceFrom}>+</span>
                <span className={styles.priceValue}>{formatCurrency(PRICING.maintenanceMonthly)}</span>
                <span className={styles.priceUnit}>/mes</span>
              </div>
              <ul className={styles.pricingFeatures}>
                <li>Mantenimiento preventivo antes de fallas</li>
                <li>Mano de obra incluida</li>
                <li>Tecnicos para antenas/estanques</li>
                <li>Equipos reemplazados se facturan aparte</li>
              </ul>
              <Link to="/login" className={styles.pricingCta}>Agregar Mantenimiento</Link>
            </div>
            <div className={styles.pricingCard}>
              <span className={styles.pricingPlan}>Add-on Almacenamiento</span>
              <div className={styles.pricingPrice}>
                <span className={styles.priceFrom}>+</span>
                <span className={styles.priceValue}>{formatCurrency(PRICING.storagePerInfra)}</span>
                <span className={styles.priceUnit}>/infra/mes</span>
              </div>
              <ul className={styles.pricingFeatures}>
                <li>Almacenamiento de datos historicos</li>
                <li>Cobro por cada torre/estanque</li>
                <li>Acceso a historiales completos</li>
              </ul>
              <Link to="/login" className={styles.pricingCta}>Agregar Almacenamiento</Link>
            </div>
            <div className={styles.pricingCard}>
              <span className={styles.pricingPlan}>Add-on Soporte Plataforma</span>
              <div className={styles.pricingPrice}>
                <span className={styles.priceFrom}>+</span>
                <span className={styles.priceValue}>{formatCurrency(PRICING.platformSupportMonthly)}</span>
                <span className={styles.priceUnit}>/mes</span>
              </div>
              <ul className={styles.pricingFeatures}>
                <li>Soporte continuo de la plataforma</li>
                <li>Actualizaciones y mejoras del sistema</li>
                <li>Se activa 6 meses despues de instalacion</li>
              </ul>
              <Link to="/login" className={styles.pricingCta}>Agregar Soporte</Link>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.testimonials}>
        <div className={styles.sectionContent}>
          <h2 className={styles.sectionTitle}>Empresas que confian en nosotros</h2>
          <div className={styles.testimonialGrid}>
            <div className={styles.testimonialCard}>
              <p className={styles.testimonialText}>"Desde que implementamos Telemetrix, redujimos un 40% los costos de mantenimiento de nuestras torres. Las alertas en tiempo real nos salvaron de 3 cortes mayores."</p>
              <div className={styles.testimonialAuthor}>
                <span className={styles.testimonialName}>Alexander C.</span>
                <span className={styles.testimonialRole}>Director de Operaciones, TelcoNorte S.A.</span>
              </div>
            </div>
            <div className={styles.testimonialCard}>
              <p className={styles.testimonialText}>"Los reportes AI nos ayudaron a optimizar la alimentacion y reducir la mortalidad en un 15%. El ROI se pago solo en 3 meses."</p>
              <div className={styles.testimonialAuthor}>
                <span className={styles.testimonialName}>Cristobal O.</span>
                <span className={styles.testimonialRole}>Gerente, OceanFresh Premium</span>
              </div>
            </div>
            <div className={styles.testimonialCard}>
              <p className={styles.testimonialText}>"La plataforma es intuitiva y el equipo tecnico responde rapidisimo. Tenemos visibilidad total de nuestras 4 estaciones base."</p>
              <div className={styles.testimonialAuthor}>
                <span className={styles.testimonialName}>Laura M.</span>
                <span className={styles.testimonialRole}>CTO, RedSur Telecomunicaciones</span>
              </div>
            </div>
          </div>
          <div className={styles.clientLogos}>
            <span className={styles.clientLogo}>TelcoNorte</span>
            <span className={styles.clientLogo}>OceanFresh</span>
            <span className={styles.clientLogo}>RedSur</span>
            <span className={styles.clientLogo}>Conecta Mobile</span>
            <span className={styles.clientLogo}>AquaSur</span>
            <span className={styles.clientLogo}>MarVerde</span>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerTop}>
            <div className={styles.footerBrand}>
              <span className={styles.logo}><Logo size={20} /></span>
              <span className={styles.brandName}>Telemetrix</span>
              <p className={styles.footerText}>Monitoreo inteligente de infraestructura IoT</p>
            </div>
            <div className={styles.footerLinks}>
              <div className={styles.footerCol}>
                <h4 className={styles.footerColTitle}>Plataforma</h4>
                <a href="#services" className={styles.footerLink}>Servicios</a>
                <a href="#pricing" className={styles.footerLink}>Planes</a>
                <Link to="/login" className={styles.footerLink}>Acceder</Link>
              </div>
              <div className={styles.footerCol}>
                <h4 className={styles.footerColTitle}>Empresa</h4>
                <a href="#" className={styles.footerLink} onClick={(e) => e.preventDefault()}>Sobre nosotros</a>
                <a href="#" className={styles.footerLink} onClick={(e) => e.preventDefault()}>Contacto</a>
                <a href="#" className={styles.footerLink} onClick={(e) => e.preventDefault()}>Politica de privacidad</a>
              </div>
              <div className={styles.footerCol}>
                <h4 className={styles.footerColTitle}>Contacto</h4>
                <span className={styles.footerLink}>info@telemetrix.co</span>
                <span className={styles.footerLink}>+57 300 000 0000</span>
                <span className={styles.footerLink}>Pereira, Colombia</span>
              </div>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <span className={styles.footerCopy}>&copy; 2026 Telemetrix. Todos los derechos reservados.</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
