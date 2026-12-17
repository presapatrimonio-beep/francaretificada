import React from 'react';
import { Globe, ExternalLink, Scale, Shield, Compass } from 'lucide-react';

export const IdealizationSection: React.FC = () => {
  return (
    <section
      id="idealizacao"
      aria-label="Idealização e Apoio Institucional"
      className="relative bg-[#050708] text-[#F0E9DC] py-24 md:py-32 border-t border-[#A7A29A]/20 overflow-hidden"
    >
      {/* Rich chiaroscuro ambient backdrop matching the site's museum aesthetic */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_55%_at_50%_0%,_rgba(196,154,69,0.12),_rgba(11,32,41,0.22)_45%,_transparent_75%)]" />
        <div
          className="absolute inset-0 opacity-[0.025] mix-blend-overlay"
          style={{
            backgroundImage: `radial-gradient(#C49A45 0.75px, transparent 0.75px), radial-gradient(#C49A45 0.75px, #050708 0.75px)`,
            backgroundSize: '24px 24px',
            backgroundPosition: '0 0, 12px 12px',
          }}
        />
        <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#050708] to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-12 relative z-10 space-y-14 md:space-y-16">
        {/* ================================================================== */}
        {/* CABEÇALHO DA SEÇÃO                                                 */}
        {/* ================================================================== */}
        <header className="text-center max-w-5xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-[#C49A45]/10 border border-[#C49A45]/35 text-[#DFC07D] text-[10px] sm:text-[11px] uppercase tracking-[0.32em] font-medium">
            <Compass className="w-3.5 h-3.5 text-[#C49A45]" />
            <span>França Retificada · 2027</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#F0E9DC] font-light tracking-[0.05em] leading-[1.18] uppercase">
            IDEALIZAÇÃO E{' '}
            <span className="text-[#DFC07D] font-normal sm:whitespace-nowrap">
              APOIO INSTITUCIONAL
            </span>
          </h2>

          {/* Ornamental Gold Divider with Central Diamond */}
          <div className="flex items-center justify-center gap-3 pt-1">
            <span className="w-16 sm:w-24 h-[1px] bg-gradient-to-r from-transparent to-[#C49A45]/80" />
            <span className="w-1.5 h-1.5 rotate-45 bg-[#C49A45] shadow-[0_0_8px_rgba(196,154,69,0.6)]" />
            <span className="w-16 sm:w-24 h-[1px] bg-gradient-to-l from-transparent to-[#C49A45]/80" />
          </div>

          <p className="font-serif text-lg sm:text-xl md:text-2xl text-[#F0E9DC]/85 font-light italic leading-relaxed max-w-3xl mx-auto">
            Uma iniciativa dedicada à história, à tradição e ao conhecimento do Regime Escocês Retificado.
          </p>
        </header>

        {/* ================================================================== */}
        {/* BLOCO I — IDEALIZADOR                                              */}
        {/* ================================================================== */}
        <div className="relative bg-gradient-to-b from-[#091118]/95 via-[#070b10]/95 to-[#050708]/95 border border-[#C49A45]/45 p-6 sm:p-10 md:p-12 shadow-[0_25px_70px_rgba(0,0,0,0.9)]">
          {/* Corner ornaments */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#DFC07D]" />
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#DFC07D]" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#DFC07D]" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#DFC07D]" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Fotografia do Idealizador */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative w-full max-w-[290px] sm:max-w-[320px] lg:max-w-none bg-[#040608] border border-[#C49A45]/50 p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.95)]">
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#C49A45]/20 bg-[#050708]">
                  <img
                    src="/assets/aistudio/WhatsApp_Image_2026-12-16_at_18.22.12_1c1d9f9e.jpeg"
                    alt="Dr. Diogo Presa — Idealizador da Expedição França Retificada 2027"
                    className="w-full h-full object-cover object-top filter contrast-[1.04] brightness-[0.98]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050708]/55 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Identificação e Trajetória Iniciática Integral */}
            <div className="lg:col-span-8 space-y-5">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.35em] text-[#C49A45] font-semibold">
                  <span className="w-2 h-[1px] bg-[#C49A45]" />
                  <span>IDEALIZADOR</span>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#F0E9DC] font-normal tracking-tight leading-tight">
                  Dr. Diogo Presa
                </h3>
              </div>

              <div className="w-20 h-[1px] bg-gradient-to-r from-[#C49A45] to-transparent" />

              <div className="bg-[#050708]/75 border border-[#A7A29A]/15 border-l-2 border-l-[#C49A45] p-5 sm:p-6">
                <p className="text-sm sm:text-[15.5px] text-[#F0E9DC]/90 font-light leading-[1.8]">
                  Diogo Presa, Mestre Maçom pela Loja Colunas de Piedade n. 245 - GLESP, CIM 63084, Soberano Grande Inspetor Geral pelo Rito Escocês Antigo e Aceito (REAA) - Grau 33, Mestre Escocês de Santo André e Cavaleiro Benfeitor da Cidade Santa pelo Grande Priorado Retificado do Brasil, Mestre Real pela Maçonaria Críptica (Rito York - Americano), Maçom do Santo Real Arco e Mestre da Marca (Rito Emulação - Inglês) e Ordens Maçônicas Aliadas, 5a Ordem de Sabedoria - Grande Inspetor Geral do Rito Francês - pelo SUPREMO CONSELHO DO RITO MODERNO PARA A REPÚBLICA FEDERATIVA DO BRASIL.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================== */}
        {/* BLOCO II — PERFIL PROFISSIONAL                                     */}
        {/* ================================================================== */}
        <div className="relative bg-[#070b10]/85 border border-[#A7A29A]/20 p-6 sm:p-10 md:p-12 shadow-[0_18px_55px_rgba(0,0,0,0.8)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Coluna Lateral: Identificação & Website */}
            <div className="lg:col-span-4 space-y-5 lg:border-r lg:border-[#A7A29A]/15 lg:pr-8 pb-6 lg:pb-0 border-b lg:border-b-0 border-[#A7A29A]/15">
              <div className="space-y-2.5">
                <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-[#C49A45] font-semibold">
                  <Scale className="w-3.5 h-3.5 text-[#C49A45]" />
                  <span>Perfil Profissional</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#F0E9DC] font-light tracking-tight leading-tight">
                  DR. DIOGO PRESA
                </h3>
                <p className="text-xs sm:text-sm text-[#DFC07D] font-sans tracking-wide font-medium leading-relaxed">
                  OAB/SP 318.251 | Sócio Executivo da Nsadvocacia.
                </p>
              </div>

              <div className="w-12 h-[1px] bg-[#C49A45]/60" />

              <div className="space-y-2 pt-1">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#A7A29A] block font-medium">
                  Website institucional:
                </span>
                <a
                  href="https://www.nsadvocacia.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-[#050708] border border-[#C49A45]/50 hover:border-[#DFC07D] hover:bg-[#C49A45]/15 text-[#DFC07D] hover:text-[#F0E9DC] text-xs sm:text-sm tracking-wider font-sans transition-all duration-300 cursor-pointer w-full sm:w-auto justify-center lg:justify-start shadow-sm"
                >
                  <Globe className="w-4 h-4 text-[#C49A45] shrink-0" />
                  <span>www.nsadvocacia.org</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#A7A29A] shrink-0" />
                </a>
              </div>
            </div>

            {/* Coluna Principal: Apresentação Profissional Integral */}
            <div className="lg:col-span-8 space-y-5 text-sm sm:text-[15.5px] text-[#F0E9DC]/85 font-light leading-[1.8]">
              <p>
                Advogado com sólida atuação nas áreas de Direito Civil, Direito Bancário e Defesa do Consumidor, acumulando mais de 12 anos de experiência jurídica e ampla vivência no setor financeiro. Especialista na condução de demandas estratégicas, consultivas e contenciosas, envolvendo contratos, responsabilidade civil, obrigações, relações de consumo, fraudes bancárias, recuperação de ativos e proteção patrimonial.
              </p>
              <p className="text-[#E2DBD0]/85">
                Reconhecido pela atuação técnica e visão estratégica na solução de conflitos complexos, presta assessoria jurídica personalizada a consumidores, empresários e empresas em todo o Brasil, por meio de atendimento moderno, eficiente e integralmente digital.
              </p>
              <p>
                Sua trajetória profissional é marcada pela combinação entre experiência prática no mercado financeiro e sólida formação jurídica, permitindo uma compreensão aprofundada das relações entre clientes, empresas e instituições financeiras. Essa visão integrada proporciona soluções seguras, eficazes e alinhadas aos objetivos de cada cliente.
              </p>
              <p className="text-[#E2DBD0]/85">
                Atua com foco na prevenção de litígios, estruturação de estratégias jurídicas, negociação de conflitos e condução de processos judiciais de alta complexidade, sempre pautado pela ética, transparência e excelência profissional.
              </p>
              <p>
                Como Sócio Executivo, lidera a atuação estratégica do escritório, dedicando-se ao desenvolvimento de soluções inovadoras e à construção de relacionamentos de confiança duradouros, com o compromisso de entregar segurança jurídica, proteção patrimonial e resultados concretos para pessoas físicas e empresas.
              </p>
            </div>
          </div>
        </div>

        {/* ================================================================== */}
        {/* BLOCO III — APOIO INSTITUCIONAL                                    */}
        {/* ================================================================== */}
        <div className="pt-2">
          <div className="relative bg-gradient-to-r from-[#050708] via-[#091118]/90 to-[#050708] border border-[#C49A45]/35 p-6 sm:p-10 shadow-[0_18px_50px_rgba(0,0,0,0.85)]">
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 sm:gap-10 text-center md:text-left">
              <div className="shrink-0">
                <img
                  src="/assets/aistudio/priorado_eddc943e.png"
                  alt="Brasão Oficial do Grande Priorado do Rito Escocês Retificado do Brasil"
                  className="h-28 sm:h-36 md:h-40 w-auto object-contain mx-auto drop-shadow-[0_10px_28px_rgba(0,0,0,0.95)]"
                  loading="lazy"
                />
              </div>

              <div className="hidden md:block w-[1px] h-24 bg-gradient-to-b from-transparent via-[#C49A45]/60 to-transparent shrink-0" />
              <div className="md:hidden w-20 h-[1px] bg-gradient-to-r from-transparent via-[#C49A45]/60 to-transparent" />

              <div className="space-y-2.5 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-[#C49A45] font-medium">
                  <Shield className="w-3.5 h-3.5 text-[#C49A45]" />
                  <span>APOIO INSTITUCIONAL</span>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl md:text-3xl text-[#F0E9DC] font-light tracking-wide leading-snug">
                  GRANDE PRIORADO DO RITO ESCOCÊS RETIFICADO DO BRASIL
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
