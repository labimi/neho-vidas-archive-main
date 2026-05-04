import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Acervo = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">Acervo</h1>
          
          <Tabs defaultValue="publicacoes" className="w-full">
            <TabsList className="grid w-full grid-cols-1">
              <TabsTrigger value="publicacoes">Publicações</TabsTrigger>
            </TabsList>
            
            <TabsContent value="publicacoes" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Publicações</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Em breve, você encontrará aqui as publicações científicas desenvolvidas pelo núcleo, 
                    incluindo artigos acadêmicos, trabalhos apresentados em encontros e outras produções 
                    científicas relacionadas à História Oral e aos estudos migratórios.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Acervo;