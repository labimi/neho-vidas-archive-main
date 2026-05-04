import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Sobre o NEPEHO</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                O Núcleo de Estudos e Pesquisa em História Oral Vidas em Movimento, vinculado ao Laboratório de Estudos de Imigração (LABIMI) é um espaço dedicado a receber arquivar e realizar pesquisas acerca das entrevistas doadas por pesquisadores da área de história vinculados a Universidade do Estado do Rio de Janeiro (UERJ) e demais instituições, que trabalham, especialmente, mas não só, com a temática das migrações.
              </p>
              
              <p className="text-muted-foreground leading-relaxed">
                A história oral é o método de pesquisa privilegiado pelo NEHOVidas em Movimento, pois permite conhecer as trajetórias individuais e coletivas dos sujeitos envolvidos nos processos migratórios, nas suas subjetividades e memórias, nos contextos socioeconômicos e políticos no país de origem e na sociedade de destino, e fornece as ferramentas necessárias para trabalhar a fonte incluindo seu arquivamento e as políticas de acesso.
              </p>
              
              <p className="text-muted-foreground leading-relaxed">
                As pesquisas desenvolvidas pelo Núcleo propiciam a formação de novos pesquisadores no campo da História Oral em interlocução com a História Pública, fomentam a publicação de inúmeros artigos científicos e a organização de encontros acadêmicos, assim como metodologia quanto as novas abordagens referentes ao armazenamento e acesso do público a fonte, a relação pesquisador-entrevistado, os processos de transcrição, etc.
              </p>
              
              <p className="text-muted-foreground leading-relaxed">
                A conjugação de um arquivo voltado para armazenar as entrevistas de História Oral, pesquisa acadêmica e formação de novos especialistas, assinala o recorte pretendido por este projeto que busca dar suporte aos pesquisadores internos e externos a Universidade, que utilizam da História Oral em seus trabalhos, e não possuem local para disponibilizar suas fontes ao público.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Objetivos</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                  <span>Arquivar os depoimentos orais de imigrantes e refugiados doados pelos pesquisadores da UERJ e de demais instituições</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                  <span>Constituir e organizar um acervo de história oral direcionado a imigração e refúgio</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                  <span>Disponibilizar o acervo para o público</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                  <span>Organizar eventos acadêmicos</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                  <span>Elaborar artigos acadêmicos</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                  <span>Formar novos pesquisadores no campo de estudos de História Oral</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                  <span>Promover a pesquisa interdisciplinar e o engajamento da comunidade acadêmica</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
