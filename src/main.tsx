/// <reference types="vite/client" />
import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Link, Route, Routes } from "react-router";
import "./firebase";
import "./styles.css";
import { Icon } from "./icons";

const profileImage = "/alejandra.jpg";

const englishBio = [
  "I am a Research Scientist at the Center for Technology and Behavioral Health (CTBH) at Dartmouth. I earned my Ph.D. in Sociology from the Pontificia Universidad Catolica de Chile, where my doctoral research explored the relationships between health professionals and pregnant migrant women who use the Chile Crece Contigo Program in Santiago, Chile.",
  "My research focuses on patient-centered communication and health disparities, with an emphasis on migrant communities. I have expertise in qualitative research methods, systematic reviews, and prospective observational studies, as well as experience in Spanish-language translation and research team leadership.",
  "Currently, my work examines interpersonal communication among patients living with dementia, their caregivers, and clinicians during clinic visits in New Hampshire and New York City (VOiCES 3). I am also engaged in collaborations with local communities, clinicians, and researchers to improve healthcare communication for Spanish-speaking populations in the United States.",
  "Before joining CTBH, I led several research projects in Chile, including a study on the implementation of a mammography decision-support tool, the development of a risk communication guide during the COVID-19 pandemic, and a study on patient-centered care for women living with breast cancer.",
];

const spanishBio = [
  "Soy Investigadora Científica en el Center for Technology and Behavioral Health (CTBH) en Dartmouth. Obtuve el Doctorado en Sociología en la Pontificia Universidad Católica de Chile, donde mi investigación doctoral analizó las relaciones entre profesionales de la salud y mujeres migrantes embarazadas que participaban en el programa Chile Crece Contigo en Santiago de Chile.",
  "Mi investigación se centra en la comunicación centrada en el paciente y las desigualdades en salud, con un énfasis particular en las comunidades migrantes. Tengo experiencia en métodos de investigación cualitativa, revisiones sistemáticas y estudios observacionales prospectivos, además de trayectoria en traducción al español y liderazgo de equipos de investigación.",
  "Actualmente, mi trabajo examina la comunicación interpersonal entre personas que viven con demencia, sus cuidadores y profesionales de salud durante las visitas médicas en New Hampshire y Nueva York (VOiCES3). Asimismo, colaboro con comunidades locales, profesionales de la salud e investigadores para mejorar la comunicación con poblaciones hispanohablantes en Estados Unidos.",
  "Antes de incorporarme al CTBH, lideré varios proyectos de investigación en Chile, entre ellos un estudio sobre la implementación de una herramienta de apoyo a la decisión para mamografías, el desarrollo de una guía de comunicación de riesgo durante la pandemia de COVID-19, y un estudio sobre atención centrada en el paciente en mujeres con cáncer de mama.",
  "A través de mi trabajo, busco promover una comunicación más equitativa, transparente e inclusiva, que permita a los pacientes y a sus acompañantes sentirse seguros al formular preguntas y participar activamente en su atención médica.",
];

const publications = [
  {
    category: "Peer-Reviewed Articles",
    items: [
      "Martinez-Pereira, A., Badola, S., Mistler, L.A., Yen, R., Alilonu, N., Onsando, W.M., Khaleghzadegan, S., & Barr, P.J. (2026). Modifications to the Roter Interaction Analysis System (RIAS) coding scheme: A scoping review. Patient Education and Counseling, 109566.",
      "Martinez-Pereira, A., Mistler, L.A., Tarczewski, S., Arcila-Mesa, M., Rapozo, C., Chodosh, J., & Barr, P. J. (2026). Using community engagement studios to involve persons living with dementia and their care partners in research design. Journal of Alzheimer’s Disease, 110(4), 1632-1639.",
      "Mistler, L., Martínez-Pereira, A., Chodosh, J., & Barr, P. (2026). Who takes care of the care partners? Asking care partners of persons with dementia about their mental health. Dartmouth Journal of Healthcare Delivery Science, 1:2(e0012).",
      "Martínez-Pereira, A., Mercado-Órdenes, M., Olivari, C., Antipichún, A., & Rocha-Jiménez, T. (2025). Transnational parenthood: A qualitative study on mental health among Haitians living in Santiago de Chile. International Journal of Migration, Health and Social Care, 21(1), 149-160.",
      "Dois, A., Fernández-González, L., Martínez-Pereira, A., Villarroel, L., Russo, M., Sepúlveda, D., & Bravo, P. (2024). Construcción y validación guía para las buenas prácticas de comunicación de riesgo durante crisis sanitarias. Horizonte de Enfermería, 35(2), 595-607.",
      "Rocha-Jiménez, T., Olivari, C., Martinez, A., Knipper, M., & Cabieses, B. (2023). “Border closure only increased precariousness”: A qualitative analysis of the effects of restrictive measures during the COVID-19 pandemic on Venezuelan’s health and human rights in South America. BMC Public Health, 23, 1846.",
      "Klimesch, A., Martinez, A., Topf, C., Harter, M., Scholl, I., & Bravo, P. (2023). Conceptualization of patient-centered care in Latin America: A scoping review. Health Expectations, 26(5):1820-1831.",
      "Bravo, P., Martinez-Pereira, A., Fernandez-Gonzalez, L., & Dois, A. (2023). What is needed to effectively communicate risk during a health crisis? A qualitative study with international experts based on the COVID-19 pandemic. BMJ Open, 13, e067531.",
      "Dois-Castellón, A., Bravo-Valenzuela, P., & Martínez-Pereira, A. (2023). Construcción y validación de una herramienta de auto-instrucción para el Buen Trato en el encuentro clínico. Revista Médica de Chile.",
      "Martínez-Pereira, A. (2022). Exclusive breastfeeding and migrant mothers’ agency in Chile. Women’s Reproductive Health. doi:10.1080/23293691.2022.2043605.",
      "Dois Castellón, A., Bravo Valenzuela, P., & Martínez Pereira, A. (2022). El Buen Trato en el encuentro clínico de enfermería características y atributos. Index de Enfermería, 31(4), 14114.",
      "Dois, A., Bravo, P., Uribe, C., & Martínez, A. (2022). Participación en el proceso reproductivo: Toma de decisiones durante el embarazo y parto. Revista Peruana de Ginecología y Obstetricia, 68(3).",
      "Bravo, P., Dois, A., Martínez, A., González-Agüero, A., Soto G., Rioseco, A., Campos S., Bustamante, C., Vargas, I., & Stacey, D. (2022). Advancing towards the implementation of patient-centred care in Chile: An opportunity to effectively practice shared decision-making. Zeitschrift für Evidenz, Fortbildung und Qualität im Gesundheitswesen. doi:10.1016/j.zefq.2022.04.022.",
    ],
  },
  {
    category: "Protocols",
    items: [
      "Barr, P. J., Martinez-Pereira, A., O’Malley, J., Carpenter-Song, E., Bruce, M. L., Jacobson, N., Onsando, W.M., Khaleghzadegan, S., Flaherty, E., Ganoe, C., Hernandez, D., Mistler, L., Oh, L., Tarczewski, S., & Chodosh, J. (2025). Evaluating the role of visit audio recordings in triadic dementia care: Study protocol. BMC Geriatrics, 25(1), 956.",
      "Bravo, P., Dois, A., Villarroel, L., Gonzalez, M., Fernandez, L., Sanchez, C., Martinez, A., Turen, V., Quezada, C., Guasalaga, M.E., & Harter, M. (2023). Factors influencing the implementation of shared decision-making in breast cancer care: Protocol for a mixed-methods study. BMJ Open, 13, e074111.",
    ],
  },
  {
    category: "Book Chapters and Guides",
    items: [
      "Bravo, P., Martínez, A., & Ramaciotti, C. (2023). Apoyo para la decisión de participar o no en una investigación en salud: El valor del proceso de consentimiento informado. In Ética y seguridad en la investigación. Aprendizajes y desafíos.",
      "Bravo, P., Martínez, A., Fernández González, L., & Dois, A. (2023). Autoridad médica: Tensiones y quiebres. In Figuras de Autoridad.",
      "Bravo, P., Martínez, A., Dois, A., Fernández, L., Sepúlveda, D., Villarroel, L., & Russo, M. (2021). Guía de buenas prácticas para la comunicación de riesgo durante una crisis sanitaria. Pontificia Universidad Católica de Chile, Santiago, Chile.",
    ],
  },
];

const aleNamePattern =
  /(Martinez-Pereira, A\.|Martínez-Pereira, A\.|Martinez, A\.|Martínez, A\.|Martínez Pereira, A\.)/g;

const italicPublicationPhrases = [
  "Patient Education and Counseling",
  "Journal of Alzheimer’s Disease",
  "International Journal of Migration, Health and Social Care",
  "Dartmouth Journal of Healthcare Delivery Science",
  "BMC Geriatrics",
  "Horizonte de Enfermería",
  "BMC Public Health",
  "Health Expectations",
  "BMJ Open",
  "Revista Médica de Chile",
  "Women’s Reproductive Health",
  "Index de Enfermería",
  "Revista Peruana de Ginecología y Obstetricia",
  "Zeitschrift für Evidenz, Fortbildung und Qualität im Gesundheitswesen",
  "Ética y seguridad en la investigación. Aprendizajes y desafíos",
  "Figuras de Autoridad",
  "Guía de buenas prácticas para la comunicación de riesgo durante una crisis sanitaria",
];

const escapedItalicPhrases = italicPublicationPhrases.map((phrase) =>
  phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
);

const citationFormatPattern = new RegExp(
  `${aleNamePattern.source}|(${escapedItalicPhrases.join("|")})`,
  "g",
);

const bioLinks: Record<string, string> = {
  "Center for Technology and Behavioral Health (CTBH)": "https://www.c4tbh.org/",
  "Pontificia Universidad Catolica de Chile": "https://uc.cl",
  "Pontificia Universidad Católica de Chile": "https://uc.cl",
  "doctoral research":
    "https://repositorio.uc.cl/server/api/core/bitstreams/fc953987-ad70-4d10-8958-674c7b47964f/content",
  "investigación doctoral":
    "https://repositorio.uc.cl/server/api/core/bitstreams/fc953987-ad70-4d10-8958-674c7b47964f/content",
  Sociology: "https://sociologia.uc.cl/",
  Sociología: "https://sociologia.uc.cl/",
  "VOiCES 3": "https://www.openrecordings.org/projects-voices",
  VOiCES3: "https://www.openrecordings.org/projects-voices",
  CTBH: "https://www.c4tbh.org/",
  Dartmouth: "https://dartmouth.edu",
};

const escapedBioLinkLabels = Object.keys(bioLinks)
  .sort((a, b) => b.length - a.length)
  .map((label) => label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));

const bioLinkPattern = new RegExp(`(${escapedBioLinkLabels.join("|")})`, "g");

const profileLinks = [
  {
    label: "Google Scholar",
    href: "https://scholar.google.com/citations?user=BRgyCGcAAAAJ&hl=en",
    icon: "scholar",
    className: "scholar",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/alejandra-martinez-pereira/",
    icon: "linkedin",
    className: "linkedin",
  },
  {
    label: "ORCID",
    href: "https://orcid.org/0000-0002-4379-0415",
    icon: "orcid",
    className: "orcid",
  },
  {
    label: "Email",
    href: "mailto:alejandra.martinez@dartmouth.edu",
    icon: "email",
    className: "email",
  },
] as const;

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="section" id={id}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function ProfileLinks() {
  return (
    <div className="profile-links" aria-label="Profile links">
      {profileLinks.map((link) => (
        <a
          key={link.label}
          href={link.href}
          className={link.className}
          aria-label={link.label}
          title={link.label}
          target={link.href.startsWith("http") ? "_blank" : undefined}
          rel={link.href.startsWith("http") ? "noreferrer" : undefined}
        >
          <Icon name={link.icon} />
        </a>
      ))}
    </div>
  );
}

function FormattedCitation({ text }: { text: string }) {
  const isAleName = (part: string) =>
    /^(Martinez-Pereira, A\.|Martínez-Pereira, A\.|Martinez, A\.|Martínez, A\.|Martínez Pereira, A\.)$/.test(
      part,
    );
  const isItalicPhrase = (part: string) =>
    (italicPublicationPhrases as readonly string[]).includes(part);
  const parts = text.split(citationFormatPattern).filter(Boolean);

  return parts.map((part, index) => {
    const key = `${part}-${index}`;

    if (isAleName(part)) {
      return <strong key={key}>{part}</strong>;
    }

    if (isItalicPhrase(part)) {
      return <em key={key}>{part}</em>;
    }

    return part;
  });
}

function PublicationGroup({
  category,
  items,
}: {
  category: string;
  items: string[];
}) {
  return (
    <section className="publication-group">
      <h3>{category}</h3>
      <ol className="publication-list">
        {items.map((item) => (
          <li key={item}>
            <FormattedCitation text={item} />
          </li>
        ))}
      </ol>
    </section>
  );
}

function LinkedBioParagraph({ text }: { text: string }) {
  const parts = text.split(bioLinkPattern).filter(Boolean);

  return (
    <p>
      {parts.map((part, index) => {
        const href = bioLinks[part];

        if (!href) {
          return part;
        }

        return (
          <a key={`${part}-${index}`} href={href} target="_blank" rel="noreferrer">
            {part}
          </a>
        );
      })}
    </p>
  );
}

function HomePage() {
  return (
    <div className="page">
      <section className="intro" aria-labelledby="intro-title">
        <figure>
          <img src={profileImage} alt="Ale Martinez" />
          <ProfileLinks />
        </figure>
        <div>
          <h2 id="intro-title">About</h2>
          {englishBio.map((paragraph) => (
            <LinkedBioParagraph key={paragraph} text={paragraph} />
          ))}
          <p>
            Through this work, I aim to foster more equitable, transparent, and
            inclusive communication, so that patients and their care partners
            feel confident asking questions and actively engaging in their care.
          </p>

          <div className="inline-divider" aria-hidden="true" />

            <h2>Sobre mí</h2>
            {spanishBio.map((paragraph) => (
              <LinkedBioParagraph key={paragraph} text={paragraph} />
            ))}
        </div>
      </section>
    </div>
  );
}

function PublicationsPage() {
  return (
    <div className="page">
      <Section id="publications" title="Publications">
        <div className="publications">
          {publications.map((group) => (
            <PublicationGroup key={group.category} {...group} />
          ))}
        </div>
      </Section>
    </div>
  );
}

function ContactPage() {
  return (
    <div className="page">
      <Section id="contact" title="Contact">
        <p>
          <a href="mailto:alejandra.martinez@dartmouth.edu">
            alejandra.martinez@dartmouth.edu
          </a>
        </p>
      </Section>
    </div>
  );
}

function App() {
  return (
    <main>
      <section className="banner" id="home">
        <nav className="banner-nav" aria-label="Primary navigation">
          <Link to="/">Home</Link>
          <Link to="/publications">Publications</Link>
          <a href="/cv_martinez_alejandra.pdf" download="cv_martinez_alejandra.pdf">
            CV
          </a>
          <Link to="/contact">Contact</Link>
        </nav>
        <div className="banner-inner">
          <h1>Alejandra Martinez-Pereira</h1>
        </div>
      </section>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/publications" element={<PublicationsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
