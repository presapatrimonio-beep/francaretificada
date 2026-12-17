import React from 'react';
import { Globe, ExternalLink, Scale, Shield } from 'lucide-react';

export const IdealizationSection: React.FC = () => {
  return (
    <section
      id="idealizacao"
      aria-label="Idealização e Apoio Institucional"
      className="relative bg-[#050708] text-[#F0E9DC] py-24 md:py-32 border-t border-[#A7A29A]/15 overflow-hidden"
    >
      {/* Subtle chiaroscuro ambient lighting matching site identity */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,_rgba(196,154,69,0.08),transparent_70%)]" />
        <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#050708] to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-12 relative z-10 space-y-14 md:space-y-16">
        {/* ================================================================== */}
        {/* CABEÇALHO DA SEÇÃO                                                 */}
        {/* ================================================================== */}
        <header className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#F0E9DC] font-light tracking-tight leading-tight uppercase">
            IDEALIZAÇÃO E <span className="text-[#C49A45] italic font-normal">APOIO INSTITUCIONAL</span>
          </h2>

          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#C49A45] to-transparent mx-auto" />

          <p className="font-serif text-base sm:text-xl text-[#DFC07D]/90 font-light italic leading-relaxed">
            Uma iniciativa dedicada à história, à tradição e ao conhecimento do Regime Escocês Retificado.
          </p>
        </header>

        {/* ================================================================== */}
        {/* BLOCO I — IDEALIZADOR                                              */}
        {/* ================================================================== */}
        <div className="relative bg-[#070b10]/90 border border-[#C49A45]/40 p-6 sm:p-10 md:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.85)]">
          {/* Corner ornaments */}
          <div className="absolute top-0 left-0 w-3.5 h-3.5 border-t-2 border-l-2 border-[#DFC07D]" />
          <div className="absolute top-0 right-0 w-3.5 h-3.5 border-t-2 border-r-2 border-[#DFC07D]" />
          <div className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b-2 border-l-2 border-[#DFC07D]" />
          <div className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b-2 border-r-2 border-[#DFC07D]" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Fotografia do Idealizador */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative w-full max-w-[300px] sm:max-w-[320px] lg:max-w-none bg-[#040608] border border-[#C49A45]/45 p-2 shadow-[0_18px_45px_rgba(0,0,0,0.9)]">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#050708]">
                  <img
                    src="/assets/aistudio/WhatsApp_Image_2026-12-16_at_18.22.12_1c1d9f9e.jpeg"
                    alt="Dr. Diogo Presa — Idealizador da Expedição França Retificada 2027"
                    className="w-full h-full object-cover object-top filter contrast-[1.03] brightness-[0.98]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050708]/55 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Identificação e Trajetória Iniciática Integral */}
            <div className="lg:col-span-8 space-y-5">
              <div className="space-y-2">
                <div className="text-xs uppercase tracking-[0.35em] text-[#C49A45] font-semibold">
                  IDEALIZADOR
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#F0E9DC] font-normal tracking-tight leading-tight">
                  Dr. Diogo Presa
                </h3>
              </div>

              <div className="w-16 h-[1px] bg-[#C49A45]/60" />

              <div className="border-l-2 border-[#C49A45]/70 pl-4 sm:pl-6 py-1">
                <p className="text-sm sm:text-base text-[#F0E9DC]/90 font-light leading-relaxed">
                  Diogo Presa, Mestre Maçom pela Loja Colunas de Piedade n. 245 - GLESP, CIM 63084, Soberano Grande Inspetor Geral pelo Rito Escocês Antigo e Aceito (REAA) - Grau 33, Mestre Escocês de Santo André e Cavaleiro Benfeitor da Cidade Santa pelo Grande Priorado Retificado do Brasil, Mestre Real pela Maçonaria Críptica (Rito York - Americano), Maçom do Santo Real Arco e Mestre da Marca (Rito Emulação - Inglês) e Ordens Maçônicas Aliadas, 5a Ordem de Sabedoria - Grande Inspetor Geral do Rito Francês - pelo SUPREMO CONSELHO DO RITO MODERNO PARA A REPÚBLICA FEDERATIVA DO BRASIL.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================== */}
        {/* BLOCO II — PERFIL PROFISSIONAL                                     */}
        {/* ================================================================== */}
        <div className="relative bg-[#070b10]/70 border border-[#A7A29A]/20 p-6 sm:p-10 md:p-12 shadow-[0_15px_50px_rgba(0,0,0,0.7)] space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#A7A29A]/15">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#C49A45] font-medium">
                <Scale className="w-3.5 h-3.5 text-[#C49A45]" />
                <span>Perfil Profissional</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#F0E9DC] font-light tracking-tight">
                DR. DIOGO PRESA
              </h3>
              <p className="text-xs sm:text-sm text-[#DFC07D] font-sans tracking-wide font-medium">
                OAB/SP 318.251 | Sócio Executivo da Nsadvocacia.
              </p>
            </div>

            <div className="flex flex-col md:items-end gap-1.5">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#A7A29A] font-light">
                Website institucional:
              </span>
              <a
                href="https://www.nsadvocacia.org"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#050708] border border-[#C49A45]/45 hover:border-[#DFC07D] hover:bg-[#C49A45]/15 text-[#DFC07D] hover:text-[#F0E9DC] text-xs sm:text-sm tracking-wider font-sans transition-all duration-300 cursor-pointer w-fit"
              >
                <Globe className="w-3.5 h-3.5 text-[#C49A45] shrink-0" />
                <span>www.nsadvocacia.org</span>
                <ExternalLink className="w-3 h-3 text-[#A7A29A] shrink-0" />
              </a>
            </div>
          </div>

          <div className="space-y-5 text-sm sm:text-base text-[#F0E9DC]/85 font-light leading-relaxed max-w-4xl">
            <p>
              Advogado com sólida atuação nas áreas de Direito Civil, Direito Bancário e Defesa do Consumidor, acumulando mais de 12 anos de experiência jurídica e ampla vivência no setor financeiro. Especialista na condução de demandas estratégicas, consultivas e contenciosas, envolvendo contratos, responsabilidade civil, obrigações, relações de consumo, fraudes bancárias, recuperação de ativos e proteção patrimonial.
            </p>
            <p className="text-[#A7A29A]">
              Reconhecido pela atuação técnica e visão estratégica na solução de conflitos complexos, presta assessoria jurídica personalizada a consumidores, empresários e empresas em todo o Brasil, por meio de atendimento moderno, eficiente e integralmente digital.
            </p>
            <p>
              Sua trajetória profissional é marcada pela combinação entre experiência prática no mercado financeiro e sólida formação jurídica, permitindo uma compreensão aprofundada das relações entre clientes, empresas e instituições financeiras. Essa visão integrada proporciona soluções seguras, eficazes e alinhadas aos objetivos de cada cliente.
            </p>
            <p className="text-[#A7A29A]">
              Atua com foco na prevenção de litígios, estruturação de estratégias jurídicas, negociação de conflitos e condução de processos judiciais de alta complexidade, sempre pautado pela ética, transparência e excelência profissional.
            </p>
            <p>
              Como Sócio Executivo, lidera a atuação estratégica do escritório, dedicando-se ao desenvolvimento de soluções inovadoras e à construção de relacionamentos de confiança duradouros, com o compromisso de entregar segurança jurídica, proteção patrimonial e resultados concretos para pessoas físicas e empresas.
            </p>
          </div>
        </div>

        {/* ================================================================== */}
        {/* BLOCO III — APOIO INSTITUCIONAL                                    */}
        {/* ================================================================== */}
        <div className="pt-4">
          <div className="relative bg-[#06090d]/90 border border-[#C49A45]/30 p-6 sm:p-10 shadow-[0_15px_45px_rgba(0,0,0,0.75)]">
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 sm:gap-10 text-center md:text-left">
              <div className="shrink-0">
                <img
                  src="/assets/aistudio/priorado_eddc943e.png"
                  alt="Brasão Oficial do Grande Priorado do Rito Escocês Retificado do Brasil"
                  className="h-28 sm:h-36 md:h-40 w-auto object-contain mx-auto drop-shadow-[0_10px_25px_rgba(0,0,0,0.95)]"
                  loading="lazy"
                />
              </div>

              <div className="hidden md:block w-[1px] h-24 bg-gradient-to-b from-transparent via-[#C49A45]/50 to-transparent shrink-0" />
              <div className="md:hidden w-20 h-[1px] bg-gradient-to-r from-transparent via-[#C49A45]/50 to-transparent" />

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
