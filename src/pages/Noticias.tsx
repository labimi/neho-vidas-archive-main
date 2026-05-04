import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Noticias = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">Notícias</h1>
          
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-xl">Blog do NEPEHOVIDAS EM MOVIMENTO</CardTitle>
                  <Badge variant="outline">Em breve</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Este espaço será dedicado a compartilhar notícias, eventos, novos projetos 
                  e atualizações sobre as atividades do Núcleo de Estudos e Pesquisa em História Oral 
                  Vidas em Movimento.
                </p>
                <p className="text-muted-foreground mt-4">
                  Aqui você encontrará informações sobre:
                </p>
                <ul className="list-disc list-inside text-muted-foreground mt-2 space-y-1">
                  <li>Eventos acadêmicos organizados pelo núcleo</li>
                  <li>Novas pesquisas e projetos em desenvolvimento</li>
                  <li>Parcerias e colaborações institucionais</li>
                  <li>Publicações e artigos científicos</li>
                  <li>Oportunidades de formação e capacitação</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Noticias;