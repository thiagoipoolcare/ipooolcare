import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { ChevronLeft, ChevronRight, Wifi, Beaker, Users, Monitor, Shield, Droplets, Leaf, Smile, Clock, TrendingUp } from 'lucide-react';
import './Home.css';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const carouselImages = [
    'https://ipoolcare.com/wp-content/uploads/2024/05/Imagem21-3.jpg',
    'https://ipoolcare.com/wp-content/uploads/2024/05/Imagem11-2.jpg',
    'https://ipoolcare.com/wp-content/uploads/2024/05/Imagem12-2.jpg'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
  };

  return (
    <div className="home-page">
      <Header />
      
      {/* Hero Carousel Section */}
      <section id="inicio" className="hero-carousel">
        <div className="carousel-title">
          <h2>A Água iPoolCare</h2>
        </div>
        <div className="carousel-container">
          <button className="carousel-btn prev" onClick={prevSlide} aria-label="Previous slide">
            <ChevronLeft size={40} />
          </button>
          
          <div className="carousel-slides">
            {carouselImages.map((img, index) => (
              <div
                key={index}
                className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
                style={{ backgroundImage: `url(${img})` }}
              />
            ))}
          </div>
          
          <button className="carousel-btn next" onClick={nextSlide} aria-label="Next slide">
            <ChevronRight size={40} />
          </button>
          
          <div className="carousel-dots">
            {carouselImages.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Problems Section */}
      <section className="problems-section">
        <div className="container">
          <div className="problems-content">
            <div className="problems-text">
              <h2>SABE TODOS AQUELES PROBLEMAS QUE ADMINISTRAR UMA PISCINA TRAZ?</h2>
              <p>Administrar uma piscina envolve uma série de desafios que vão além do simples cuidado com a água. É necessário um planejamento eficiente, conhecimento técnico e uma gestão atenta para garantir que a piscina permaneça um local de lazer seguro e saudável.</p>
            </div>
            <div className="problems-image">
              <img src="https://ipoolcare.com/wp-content/uploads/2024/05/wepik-export-20240327221844XfJe-1024x683.png" alt="Pessoa preocupada" />
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="solucao" className="solution-section">
        <div className="container">
          <h2 className="section-title-white">Nossa solução</h2>
          <div className="solution-grid">
            <div className="solution-card">
              <div className="solution-icon">
                <Wifi size={40} />
              </div>
              <h3>1. CPU e o exclusivo software iPoolCare para tratamento inteligente</h3>
              <p>Tecnologias avançadas de comunicação para gerenciar e monitorar a qualidade em tempo real, prevenindo problemas e garantindo água saudável.</p>
            </div>
            <div className="solution-card">
              <div className="solution-icon">
                <Beaker size={40} />
              </div>
              <h3>2. Automação completa e a combinação química ideal</h3>
              <p>Sensores e dosadores são controlados por algoritmos avançados, ajustando a dosagem dos produtos para cada tipo de piscina.</p>
            </div>
            <div className="solution-card">
              <div className="solution-icon">
                <Users size={40} />
              </div>
              <h3>3. Treinamento e capacitação para pessoal</h3>
              <p>Os "ninjas" são treinados para monitoramento local e para realizar cuidados estéticos.</p>
            </div>
            <div className="solution-card">
              <div className="solution-icon">
                <Monitor size={40} />
              </div>
              <h3>4. Visualização em tempo real da qualidade da água</h3>
              <p>Banhistas e administradores têm acesso direto de qualquer lugar remoto, além de monitores na área da piscina.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section id="vantagens" className="advantages-section">
        <div className="container">
          <h2 className="section-title">VANTAGENS PARA OS ADMINISTRADORES</h2>
          <div className="advantages-grid">
            <div className="advantage-card">
              <div className="advantage-icon">
                <Shield size={48} />
              </div>
              <h3>Prevenção</h3>
              <ul>
                <li>Alertas automáticos sobre problemas.</li>
                <li>Menor risco de exposição à Vigilância Sanitária e de passivos trabalhistas.</li>
              </ul>
            </div>
            <div className="advantage-card">
              <div className="advantage-icon">
                <Leaf size={48} />
              </div>
              <h3>Sustentabilidade</h3>
              <ul>
                <li>Menor troca da água.</li>
                <li>Redução do uso das bombas.</li>
              </ul>
            </div>
            <div className="advantage-card highlight">
              <div className="advantage-icon">
                <Smile size={48} />
              </div>
              <h3>PAZ DE ESPÍRITO</h3>
            </div>
            <div className="advantage-card">
              <div className="advantage-icon">
                <Smile size={48} />
              </div>
              <h3>Satisfação do usuário</h3>
              <ul>
                <li>Usuário mais satisfeito.</li>
                <li>Menos reclamações.</li>
                <li>Superação das expectativas dos banhistas.</li>
              </ul>
            </div>
            <div className="advantage-card">
              <div className="advantage-icon">
                <Clock size={48} />
              </div>
              <h3>Praticidade</h3>
              <ul>
                <li>Gestão e manutenção da automação.</li>
                <li>Controle de parâmetros com garantia da qualidade da água.</li>
                <li>Relatórios automáticos e acompanhamento em tempo real.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Wave Divider */}
      <div className="wave-divider">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0 C150,50 350,0 600,50 C850,100 1050,50 1200,0 L1200,120 L0,120 Z" fill="#FF7043"/>
        </svg>
      </div>

      {/* Benefits Section */}
      <section className="benefits-section">
        <div className="container">
          <h2 className="section-title-dark">Benefícios para os usuários</h2>
          <div className="benefits-grid">
            <div className="benefit-item">
              <div className="benefit-icon">
                <Shield size={40} />
              </div>
              <p>Liberdade para todos nadarem na água sem risco de contaminações.</p>
            </div>
            <div className="benefit-item">
              <div className="benefit-icon">
                <Droplets size={40} />
              </div>
              <p>Sem excesso de produtos químicos. Mergulho liberado!</p>
            </div>
            <div className="benefit-item">
              <div className="benefit-icon">
                <Clock size={40} />
              </div>
              <p>Maior disponibilidade da piscina. Água boa o tempo todo.</p>
            </div>
            <div className="benefit-item">
              <div className="benefit-icon">
                <Leaf size={40} />
              </div>
              <p>Sem o mau cheiro da cloramina.</p>
            </div>
            <div className="benefit-item">
              <div className="benefit-icon">
                <TrendingUp size={40} />
              </div>
              <p>Conhecimento da temperatura e da qualidade da água, antes mesmo de entrar nela.</p>
            </div>
            <div className="benefit-item">
              <div className="benefit-icon">
                <Smile size={40} />
              </div>
              <p>Sem cabelos ressecados e sem pele coçando.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section id="tecnologia" className="technology-section">
        <div className="container">
          <h2>Nossa Tecnologia</h2>
          <div className="technology-content">
            <div className="technology-text">
              <p>Tecnologia <strong>exclusiva e proprietária</strong> criada por nós para garantir um <strong>tratamento infalível</strong> da água da piscina. Inclui <strong>hardware, software</strong>, plataforma de <strong>monitoramento e controle remoto</strong>, além de <strong>comunicação em tempo real</strong> para garantir eficiência e precisão em todo o processo.</p>
            </div>
            <div className="technology-image">
              <img src="https://ipoolcare.com/wp-content/uploads/2024/05/Ativo-4.png" alt="Tecnologia iPoolCare" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="depoimentos" className="testimonials-section">
        <div className="container">
          <h2>Depoimentos de nossos clientes</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <p>"Agora eu entro na água para dar aula e sinto uma grande diferença em relação às outras piscinas onde sou professor. É muito bom poder ver como está a água aqui na TV."</p>
              <div className="testimonial-author">Professor de Natação</div>
            </div>
            <div className="testimonial-card">
              <p>"Todos estão comentando como está linda a piscina coberta. Desde que a iPoolCare esta aqui, nunca mais tivemos problemas."</p>
              <div className="testimonial-author">Ninja da Piscina</div>
            </div>
            <div className="testimonial-card">
              <p>Eu nunca mais me preocupei com a piscina e ainda a iPoolCare me avisa antes de acontecer um problema... Foi assim com o aquecedor da interna e com a bomba da piscina grande.</p>
              <div className="testimonial-author">Gestor</div>
            </div>
            <div className="testimonial-card">
              <p>"Antes tinha um cheiro estranho na piscina, eu não deixava o meu filho ficar muito tempo, senão ele ficava com coceira e cheiro de cloro. Agora está ótima, estamos muito satisfeitos!"</p>
              <div className="testimonial-author">Morador</div>
            </div>
            <div className="testimonial-card">
              <p>"Depois da iPoolCare reduzimos o consumo de água e de energia e zeramos as reclamações dos moradores em relação à qualidade da água."</p>
              <div className="testimonial-author">Gestora</div>
            </div>
            <div className="testimonial-card">
              <p>"Antes chegamos a usar três empresas ao mesmo tempo para tratar a nossa piscina, que é a nossa "cereja do bolo"... A iPoolCare sozinha resolveu todas as nossas ofensivas em relação a piscina, agora ela é um orgulho nosso."</p>
              <div className="testimonial-author">Gestor</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Vision Values Section */}
      <section id="missao" className="mvv-section">
        <div className="container">
          <div className="mvv-grid">
            <div className="mvv-card">
              <div className="mvv-icon">
                <img src="https://ipoolcare.com/wp-content/uploads/2024/05/Missao-2.png" alt="Missão" />
              </div>
              <h3>Missão</h3>
              <ul>
                <li>Ser o maior e melhor sistema de controle e monitoramento de qualidade de águas do mercado.</li>
              </ul>
            </div>
            <div className="mvv-card">
              <div className="mvv-icon">
                <img src="https://ipoolcare.com/wp-content/uploads/elementor/thumbs/visao-4-qom03fu7pul0fvw6jarhkych5y20245y2omzlo7u4w.png" alt="Visão" />
              </div>
              <h3>Visão</h3>
              <ul>
                <li>Entregar aos usuários a certeza de uma água segura, aos administradores a paz de espírito em saber sobre os aspectos da água o tempo todo, aos parceiros um método infalível de tratamento de águas e ao meio ambiente sustentabilidade;</li>
                <li>Agregar valor para o cliente e para empresa;</li>
                <li>Transformar a cultura de percepção da qualidade da água.</li>
              </ul>
            </div>
            <div className="mvv-card">
              <div className="mvv-icon">
                <img src="https://ipoolcare.com/wp-content/uploads/2024/05/Valores.png" alt="Valores" />
              </div>
              <h3>Valores</h3>
              <ul>
                <li>Promessa feita, promessa cumprida;</li>
                <li>Otimismo;</li>
                <li>Transparência e confiança;</li>
                <li>Aprendizado, melhoria e crescimento contínuos (bola de neve positiva!);</li>
                <li>Relações ganha-ganha;</li>
                <li>Respeito à vida, às pessoas, ao meio ambiente.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="nos" className="about-section">
        <div className="container">
          <div className="about-content">
            <div className="about-image">
              <img src="https://ipoolcare.com/wp-content/uploads/2024/05/WhatsApp-Image-2024-04-17-at-21.41.04.jpeg" alt="Equipe iPoolCare" />
            </div>
            <div className="about-text">
              <h2>Nós</h2>
              <h3>Conheça a iPoolCare: uma inovação em tratamento de águas de piscinas</h3>
              <p>A iPoolCare emergiu em 2019 como uma inovação destinada a repensar o tratamento de piscinas. Com o poder da tecnologia IoT, nossa plataforma mergulha na água e oferece uma gestão de piscinas inteligente, intuitiva e livre de preocupações para todos os amantes da água.</p>
              <p>Esqueça o ditado "O que os olhos não veem, o coração não sente". Anos de experiência nos mostraram que há muito mais sob a superfície da água do que as pessoas imaginam e acreditamos no poder dos dados para manter cada piscina sob nosso cuidado límpida e saudável. Meticulosa observação e pesquisa nos ensinaram que equilibrar a química da piscina é essencial, mas não precisa ser uma tarefa complicada e com desperdícios.</p>
              <p>Nossa tecnologia IoT atua como os olhos e o cérebro da piscina, monitorando continuamente a qualidade da água e ajustando-se automaticamente para manter tudo em harmonia. Fornecemos informações detalhadas e acessíveis para os administradores e usuários, garantindo que todos os banhistas desfrutem de uma água impecável a qualquer hora.</p>
              <p>A iPoolCare está aqui para elevar o tratamento de piscinas a um novo nível de clareza e facilidade.</p>
              <h4>Pronto para um mergulho na era da tecnologia inteligente?</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contatos" className="contact-section">
        <div className="container">
          <h2>Contatos</h2>
          <p className="contact-intro">Estamos aqui para ajudar e responder a todas as suas perguntas! Se você precisar de assistência, informação adicional ou apenas quiser dizer "oi", não hesite em entrar em contato conosco.</p>
          <p className="contact-intro">Ficaremos felizes em ouvir de você e responderemos o mais rápido possível. Aguardamos ansiosamente sua mensagem!</p>
          
          <div className="contact-grid">
            <div className="contact-method">
              <h3>Email</h3>
              <p>Prefere contatar-nos por e-mail? Estamos à disposição! Basta enviar uma mensagem para qualquer um dos endereços abaixo, e teremos o prazer de ajudar em tudo o que precisar. Por favor, note que nosso prazo de resposta por e-mail pode ser de até 2 dias úteis.</p>
              <div className="contact-details">
                <a href="mailto:fabiola@ipoolcare.com">fabiola@ipoolcare.com</a>
                <a href="mailto:mauro@ipoolcare.com">mauro@ipoolcare.com</a>
              </div>
            </div>
            
            <div className="contact-method">
              <h3>Whatsapp</h3>
              <p>Prefere entrar em contato por WhatsApp? Sem problemas! Basta clicar no link abaixo e nos enviar uma mensagem, estamos totalmente à disposição para ajudar.</p>
              <div className="contact-details">
                <a href="https://api.whatsapp.com/send?phone=5511982922298" target="_blank" rel="noopener noreferrer">(11) 98292-2298</a>
                <a href="https://api.whatsapp.com/send?phone=5511982770880" target="_blank" rel="noopener noreferrer">(11) 98277-0880</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
