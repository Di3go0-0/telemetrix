import { Link } from 'react-router';
import { ThemeToggle } from '../../Components/ThemeToggle';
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
            <span className={styles.logo}>T</span>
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
          <p className={styles.sectionSubtitle}>Precios mensuales de la plataforma. La instalacion de sensores se cotiza aparte segun tu infraestructura.</p>
          <div className={styles.pricingGrid}>
            <div className={styles.pricingCard}>
              <span className={styles.pricingPlan}>Normal</span>
              <div className={styles.pricingPrice}>
                <span className={styles.priceFrom}>Desde</span>
                <span className={styles.priceValue}>{formatCurrency(3800000)}</span>
                <span className={styles.priceUnit}>/mes</span>
              </div>
              <ul className={styles.pricingFeatures}>
                <li>Dashboard personalizado</li>
                <li>Monitoreo en tiempo real 24/7</li>
                <li>Alertas y notificaciones</li>
                <li>Historial de datos 30 dias</li>
                <li>Soporte por email</li>
              </ul>
              <Link to="/login" className={styles.pricingCta}>Comenzar</Link>
            </div>
            <div className={`${styles.pricingCard} ${styles.pricingFeatured}`}>
              <span className={styles.pricingBadge}>Recomendado</span>
              <span className={styles.pricingPlan}>AI</span>
              <div className={styles.pricingPrice}>
                <span className={styles.priceFrom}>Desde</span>
                <span className={styles.priceValue}>{formatCurrency(4500000)}</span>
                <span className={styles.priceUnit}>/mes</span>
              </div>
              <ul className={styles.pricingFeatures}>
                <li>Todo lo del plan Normal</li>
                <li>Reportes AI mensuales</li>
                <li>Predicciones inteligentes</li>
                <li>Recomendaciones de optimizacion</li>
                <li>Soporte prioritario 24/7</li>
                <li>Monitoreo avanzado</li>
              </ul>
              <Link to="/login" className={styles.pricingCtaFeatured}>Comenzar con AI</Link>
            </div>
            <div className={styles.pricingCard}>
              <span className={styles.pricingPlan}>Enterprise</span>
              <div className={styles.pricingPrice}>
                <span className={styles.priceValue}>A medida</span>
              </div>
              <ul className={styles.pricingFeatures}>
                <li>Todo lo del plan Premium</li>
                <li>Multiples sitios/sedes</li>
                <li>Integracion con tus sistemas</li>
                <li>SLA personalizado</li>
                <li>Account manager dedicado</li>
              </ul>
              <Link to="/login" className={styles.pricingCta}>Contactanos</Link>
            </div>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerBrand}>
            <span className={styles.logo}>T</span>
            <span className={styles.brandName}>Telemetrix</span>
          </div>
          <p className={styles.footerText}>Monitoreo inteligente de infraestructura IoT</p>
        </div>
      </footer>
    </div>
  );
};
