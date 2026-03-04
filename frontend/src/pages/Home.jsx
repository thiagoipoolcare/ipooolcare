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
    'https://ipoolcare.com/wp-content/uploads/2024/05/Imagem12-2.jpg',
    'https://ipoolcare.com/wp-content/uploads/2024/05/Imagem13-2.jpg',
    'https://ipoolcare.com/wp-content/uploads/2024/05/Imagem14-2.jpg',
    'https://ipoolcare.com/wp-content/uploads/2024/05/Imagem15-2.jpg',
    'https://ipoolcare.com/wp-content/uploads/2024/05/Imagem16-2.jpg',
    'https://ipoolcare.com/wp-content/uploads/2024/05/Imagem17-2.jpg',
    'https://ipoolcare.com/wp-content/uploads/2024/05/Imagem18-2.jpg',
    'https://ipoolcare.com/wp-content/uploads/2024/05/Imagem20-2.jpg'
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

      {/* ART Inteligente Section */}
      <section id="art-inteligente" className="art-inteligente-section">
        <div className="container">
          {/* Slide 1 - Header */}
          <div className="art-header">
            <h2>ART Inteligente</h2>
            <p className="art-subtitle">Responsabilidade Técnica com Monitoramento 24/7<br/>e Formação dos "Ninjas da Piscina"</p>
          </div>

          {/* Slide 2 - Resolução 332/25 */}
          <div className="art-resolucao">
            <h3>Resolução 332/25</h3>
            <h4>O que a legislação exige:</h4>
            <p className="art-intro">A legislação exige <strong>responsável técnico com emissão de ART</strong> para piscinas de uso coletivo. Isso significa que no cenário atual há:</p>
            
            <div className="art-problems-grid">
              <div className="art-problem-card">
                <h5>Responsabilidade técnica passiva e reativa</h5>
              </div>
              <div className="art-problem-card">
                <h5>Falta de supervisão contínua dos parâmetros</h5>
              </div>
              <div className="art-problem-card">
                <h5>Risco operacional elevado sem monitoramento</h5>
              </div>
              <div className="art-problem-card">
                <h5>Equipes operacionais sem capacitação técnica</h5>
              </div>
              <div className="art-problem-card">
                <h5>Ausência de transparência para os usuários</h5>
              </div>
              <div className="art-problem-card">
                <h5>Dados técnicos desorganizados e inacessíveis</h5>
              </div>
            </div>

            <div className="art-resultado-banner">
              <p>O resultado: Conformidade legal sem gestão técnica real.</p>
            </div>
          </div>

          {/* Slide 3 - Base Sólida */}
          <div className="art-base-solida">
            <h3>Base Sólida</h3>
            <h4>O Que a iPoolCare entrega</h4>
            
            <div className="art-delivers-grid">
              <div className="art-deliver-item">
                <div className="deliver-icon">📋</div>
                <h5>Gestão Operacional</h5>
                <p>Organização de rotinas, manutenção preventiva e controle de produtos químicos.</p>
              </div>
              <div className="art-deliver-item">
                <div className="deliver-icon">🎧</div>
                <h5>Suporte Técnico</h5>
                <p>Equipe especializada disponível para orientação e resolução ágil de problemas.</p>
              </div>
              <div className="art-deliver-item">
                <div className="deliver-icon">📊</div>
                <h5>Relatórios e Análises</h5>
                <p>Dados estruturados e históricos sobre a performance das piscinas.</p>
              </div>
              <div className="art-deliver-item">
                <div className="deliver-icon">📡</div>
                <h5>Integração IoT</h5>
                <p>Compatibilidade total com sistemas de dosagem automática e sensores.</p>
              </div>
            </div>

            <div className="art-transform-banner">
              <p>Transformando soluções em <strong>Gestão Técnica Inteligente</strong> com responsabilidade formal e monitoramento contínuo.</p>
            </div>
          </div>

          {/* Slide 4 - IPOOLCARE ART INTELIGENTE */}
          <div className="art-valor-real">
            <h3>IPOOLCARE ART INTELIGENTE</h3>
            <h4>Mais do que cumprir uma exigência legal, entregamos valor real</h4>
            
            <div className="art-valor-grid">
              <div className="art-valor-card">
                <div className="valor-icon">⚖️</div>
                <h5>Segurança Jurídica</h5>
                <p>ART formal com profissional habilitado.</p>
              </div>
              <div className="art-valor-card">
                <div className="valor-icon">⚙️</div>
                <h5>Gestão Técnica</h5>
                <p>Análise periódica e diretrizes formais.</p>
              </div>
              <div className="art-valor-card">
                <div className="valor-icon">📡</div>
                <h5>Monitoramento 24/7</h5>
                <p>Tecnologia IoT exclusiva em tempo real.</p>
              </div>
              <div className="art-valor-card">
                <div className="valor-icon">📱</div>
                <h5>Transparência</h5>
                <p>Dados disponíveis 24h para gestão e usuários.</p>
              </div>
              <div className="art-valor-card">
                <div className="valor-icon">👨‍🏫</div>
                <h5>Capacitação</h5>
                <p>Formação dos "Ninjas da Piscina".</p>
              </div>
            </div>

            <div className="art-protege-banner">
              <p>Protege juridicamente, sanitariamente e operacionalmente.</p>
            </div>
          </div>

          {/* Slide 5 - O Que Está Incluso */}
          <div className="art-pilares">
            <h3>O Que Está Incluso</h3>
            <h4 className="pilares-subtitle">OS 5 PILARES DA SOLUÇÃO</h4>

            <div className="art-pilares-grid">
              <div className="art-pilar-card">
                <div className="pilar-number">1</div>
                <div className="pilar-content">
                  <h5>Responsabilidade Técnica Formal</h5>
                  <ul>
                    <li>Profissional habilitado responsável</li>
                    <li>Emissão de ART conforme legislação</li>
                    <li>Assunção formal de responsabilidade</li>
                  </ul>
                </div>
              </div>

              <div className="art-pilar-card">
                <div className="pilar-number">2</div>
                <div className="pilar-content">
                  <h5>Monitoramento Remoto 24/7</h5>
                  <ul>
                    <li>Acompanhamento contínuo dos parâmetros</li>
                    <li>Supervisão da automação de dosagem</li>
                    <li>Controle remoto da casa de máquinas</li>
                    <li>Histórico técnico estruturado</li>
                    <li>Identificação preventiva de falhas</li>
                  </ul>
                </div>
              </div>

              <div className="art-pilar-card">
                <div className="pilar-number">3</div>
                <div className="pilar-content">
                  <h5>Gestão Técnica Contínua</h5>
                  <ul>
                    <li>Análise periódica de parâmetros</li>
                    <li>Diretrizes técnicas formais</li>
                    <li>Relatórios técnicos detalhados</li>
                    <li>Suporte ao síndico e administração</li>
                  </ul>
                </div>
              </div>

              <div className="art-pilar-card">
                <div className="pilar-number">4</div>
                <div className="pilar-content">
                  <h5>Transparência Total</h5>
                  <ul>
                    <li>Dados disponíveis 24h por dia</li>
                    <li>Painel técnico para gestão</li>
                    <li>Exibição dos parâmetros aos usuários</li>
                  </ul>
                </div>
              </div>

              <div className="art-pilar-card">
                <div className="pilar-number">5</div>
                <div className="pilar-content">
                  <h5>Formação dos "Ninjas da Piscina"</h5>
                  <ul>
                    <li>Treinamento técnico sobre qualidade da água</li>
                    <li>Procedimentos seguros de operação</li>
                    <li>Manuseio correto de produtos químicos</li>
                    <li>Rotinas preventivas e identificação de riscos</li>
                    <li>Alinhamento com protocolos iPoolCare</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 6 - Comparativo */}
          <div className="art-comparison">
            <h3>COMPARATIVO ESTRATÉGICO</h3>
            <p className="comparison-subtitle">ART Tradicional vs iPoolCare ART Inteligente</p>
            
            <div className="comparison-wrapper">
              <div className="comparison-column tradicional">
                <h4>ART Tradicional</h4>
                <div className="comparison-item">
                  <p className="item-label">MODELO DE ATUAÇÃO</p>
                  <p className="item-value">Documento anual</p>
                </div>
                <div className="comparison-item">
                  <p className="item-label">RESPONSABILIDADE</p>
                  <p className="item-value">Responsabilidade passiva</p>
                </div>
                <div className="comparison-item">
                  <p className="item-label">SUPERVISÃO</p>
                  <p className="item-value">Sem supervisão remota</p>
                </div>
                <div className="comparison-item">
                  <p className="item-label">CAPACITAÇÃO</p>
                  <p className="item-value">Sem capacitação da equipe</p>
                </div>
                <div className="comparison-item">
                  <p className="item-label">TRANSPARÊNCIA</p>
                  <p className="item-value">Sem transparência</p>
                </div>
                <div className="comparison-item">
                  <p className="item-label">RISCO</p>
                  <p className="item-value">Risco operacional elevado</p>
                </div>
              </div>

              <div className="comparison-column inteligente">
                <h4>iPoolCare ART Inteligente</h4>
                <div className="comparison-item">
                  <p className="item-label">MODELO DE ATUAÇÃO</p>
                  <p className="item-value">Gestão técnica contínua</p>
                </div>
                <div className="comparison-item">
                  <p className="item-label">RESPONSABILIDADE</p>
                  <p className="item-value">Monitoramento 24/7</p>
                </div>
                <div className="comparison-item">
                  <p className="item-label">SUPERVISÃO</p>
                  <p className="item-value">Tecnologia IoT exclusiva</p>
                </div>
                <div className="comparison-item">
                  <p className="item-label">CAPACITAÇÃO</p>
                  <p className="item-value">Formação dos "Ninjas"</p>
                </div>
                <div className="comparison-item">
                  <p className="item-label">TRANSPARÊNCIA</p>
                  <p className="item-value">Dados acessíveis aos usuários</p>
                </div>
                <div className="comparison-item">
                  <p className="item-label">RISCO</p>
                  <p className="item-value">Risco mitigado</p>
                </div>
              </div>
            </div>

            <div className="comparison-footer-banner">
              <p>A ART tradicional protege formalmente.<br/>A iPoolCare ART Inteligente protege <strong>juridicamente, sanitariamente e operacionalmente</strong>.</p>
            </div>
          </div>

          {/* Slide 7 - Requisitos e Planos */}
          <div className="art-plans">
            <h3>Requisitos e Planos</h3>
            <p className="plans-subtitle">Modelo de Precificação Mensal Recorrente</p>

            <div className="plans-container">
              <div className="requisitos-card">
                <h4>Requisitos para Adesão</h4>
                
                <div className="requisito-section">
                  <h5>ESTRUTURA TÉCNICA</h5>
                  <ul>
                    <li>Casa de máquinas adequada</li>
                    <li>Sistema de filtração funcional</li>
                    <li>Automação básica de dosagem</li>
                    <li>Internet estável</li>
                  </ul>
                </div>

                <div className="requisito-section">
                  <h5>CONDIÇÕES OPERACIONAIS</h5>
                  <ul>
                    <li>Reposição adequada de água</li>
                    <li>Manutenção preventiva</li>
                    <li>Colaborador responsável</li>
                  </ul>
                </div>

                <div className="requisito-section">
                  <h5>COMPROMISSO</h5>
                  <ul>
                    <li>Cumprimento de protocolos</li>
                    <li>Permissão para auditorias</li>
                  </ul>
                </div>
              </div>

              <div className="plans-pricing-grid">
                <div className="pricing-card essencial">
                  <div className="pricing-header">
                    <div className="plan-medal">🥉</div>
                    <h4>ESSENCIAL</h4>
                    <div className="pricing-amount">R$ 2.000 - 2.500</div>
                  </div>
                  <div className="pricing-body">
                    <ul>
                      <li>ART + Monitoramento remoto</li>
                      <li>Relatório mensal</li>
                      <li>Treinamento inicial da equipe</li>
                      <li>1 piscina</li>
                    </ul>
                  </div>
                </div>

                <div className="pricing-card avancado">
                  <div className="pricing-header">
                    <div className="plan-medal">🥈</div>
                    <h4>AVANÇADO</h4>
                    <div className="pricing-amount">R$ 2.500 - 3.000</div>
                  </div>
                  <div className="pricing-body">
                    <ul>
                      <li>Tudo do Essencial +</li>
                      <li>Relatórios quinzenais</li>
                      <li>Acompanhamento técnico proativo</li>
                      <li>Reciclagem anual dos operadores</li>
                    </ul>
                  </div>
                </div>

                <div className="pricing-card premium">
                  <div className="pricing-header">
                    <div className="plan-medal">🥇</div>
                    <h4>PREMIUM</h4>
                    <div className="pricing-amount">R$ 3.000 - 4.000</div>
                  </div>
                  <div className="pricing-body">
                    <ul>
                      <li>Tudo do Avançado +</li>
                      <li>Painel visível aos usuários</li>
                      <li>Relatórios personalizados</li>
                      <li>Treinamentos presenciais</li>
                      <li>Certificação "Ninja da Piscina"</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Slide 8 - CTA */}
          <div className="art-cta">
            <h3>Vamos Transformar a Gestão da Sua Piscina?</h3>
            <p>Garanta segurança jurídica, economia operacional e água saudável sempre.</p>
            <a href="https://api.whatsapp.com/send?phone=5511982922298" className="art-cta-button" target="_blank" rel="noopener noreferrer">
              Agende uma Avaliação
            </a>
            <div className="cta-logo">
              <img src="https://ipoolcare.com/wp-content/uploads/2024/05/logo.png" alt="iPoolCare" />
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
