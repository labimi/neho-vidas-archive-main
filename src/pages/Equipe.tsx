import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ExternalLink } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Equipe = () => {
  const equipe = [
    {
      nome: "Profa. Dra. Érica Sarmiento da Silva",
      descricao: "Professora Associada de História de América da Universidade do Estado do Rio de Janeiro (UERJ).",
      lattes: "http://lattes.cnpq.br/4609263183087012",
      tipo: "Coordenador",
      imagem: "/images/avatar-erica.jpg"
    },
    {
      nome: "Prof. Dr. Mário Brum",
      descricao: "Professor de Teoria e Ensino de História no Departamento de História - IFCH - UERJ e professor permanente no Mestrado Profissional em Ensino de História (ProfHistória) – UERJ.",
      lattes: "http://lattes.cnpq.br/2015880806399937",
      tipo: "Coordenador",
      imagem: "/images/avatar-mario.jpg"
    },
    {
      nome: "Maria Inês Pereira Schettino",
      descricao: "Doutoranda e Mestra (2024) em História Política, na linha de Política e Sociedade, pelo Instituto de Filosofia e Ciências Humanas da Universidade do Estado do Rio de Janeiro (IFCH-UERJ) - Bolsista CAPES.",
      lattes: "http://lattes.cnpq.br/4242001421059228",
      tipo: "Pesquisador",
      imagem: "/images/avatar-ines.jpg"
    },
    {
      nome: "Natalia da Paz Lage",
      descricao: "Doutoranda e Mestra (2024) em História Política, na linha de Política e Cultura, pelo Instituto de Filosofia e Ciências Humanas da Universidade do Estado do Rio de Janeiro (IFCH-UERJ), com pesquisa financiada pela Fundação Carlos Chagas Filho de Amparo à Pesquisa do Estado do Rio de Janeiro (FAPERJ).",
      lattes: "http://lattes.cnpq.br/8365724776208285",
      tipo: "Pesquisador",
      imagem: "/images/avatar-natalia.jpg"
    }
  ];

  const todosPesquisadores = [
    {
      nome: "Profa. Dra. Érica Sarmiento da Silva",
      descricao: "Professora Associada de História de América da Universidade do Estado do Rio de Janeiro (UERJ).",
      lattes: "http://lattes.cnpq.br/4609263183087012",
      tipo: "Coordenador",
      imagem: "/images/avatar-erica.jpg"
    },
    {
      nome: "Prof. Dr. Mário Brum",
      descricao: "Professor de Teoria e Ensino de História no Departamento de História - IFCH - UERJ e professor permanente no Mestrado Profissional em Ensino de História (ProfHistória) – UERJ.",
      lattes: "http://lattes.cnpq.br/2015880806399937",
      tipo: "Coordenador",
      imagem: "/images/avatar-mario.jpg"
    },
    {
      nome: "Maria Inês Pereira Schettino",
      descricao: "Doutoranda e Mestra (2024) em História Política, na linha de Política e Sociedade, pelo Instituto de Filosofia e Ciências Humanas da Universidade do Estado do Rio de Janeiro (IFCH-UERJ) - Bolsista CAPES.",
      lattes: "http://lattes.cnpq.br/4242001421059228",
      tipo: "Pesquisador",
      imagem: "/images/avatar-ines.jpg"
    },
    {
      nome: "Natalia da Paz Lage",
      descricao: "Doutoranda e Mestra (2024) em História Política, na linha de Política e Cultura, pelo Instituto de Filosofia e Ciências Humanas da Universidade do Estado do Rio de Janeiro (IFCH-UERJ), com pesquisa financiada pela Fundação Carlos Chagas Filho de Amparo à Pesquisa do Estado do Rio de Janeiro (FAPERJ).",
      lattes: "http://lattes.cnpq.br/8365724776208285",
      tipo: "Pesquisador",
      imagem: "/images/avatar-natalia.jpg"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Equipe e Pesquisadores</h1>
            <p className="text-muted-foreground mb-8">
              Conheça nossa equipe de coordenadores e pesquisadores do NEPEHO Vidas em Movimento
            </p>
          </div>

          {/* Seção Equipe */}
          <div>
            <h2 className="text-3xl font-bold mb-6">Equipe</h2>
            <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
              {equipe.map((pessoa) => (
                <Card key={pessoa.nome} className="h-full">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <Avatar className="w-20 h-20">
                        <AvatarImage src={pessoa.imagem} alt={pessoa.nome} />
                        <AvatarFallback>{pessoa.nome.split(' ').map(n => n[0]).join('').slice(0, 2)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <CardTitle className="flex items-start justify-between">
                          <span className="text-lg">{pessoa.nome}</span>
                          <Badge variant="default">{pessoa.tipo}</Badge>
                        </CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{pessoa.descricao}</p>
                    <a 
                      href={pessoa.lattes} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-primary hover:underline"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Currículo Lattes
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Seção Pesquisadores */}
          <div>
            <h2 className="text-3xl font-bold mb-6">Pesquisadores</h2>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-primary">Coordenadores</h3>
              {todosPesquisadores.filter(p => p.tipo === "Coordenador").map((pessoa) => (
                <div key={pessoa.nome} className="flex items-start gap-4 p-4 border rounded-lg bg-card">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src={pessoa.imagem} alt={pessoa.nome} />
                    <AvatarFallback>{pessoa.nome.split(' ').map(n => n[0]).join('').slice(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h4 className="font-semibold text-lg">{pessoa.nome}</h4>
                    <p className="text-muted-foreground text-sm mb-2">{pessoa.descricao}</p>
                    <a 
                      href={pessoa.lattes} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-primary hover:underline text-sm"
                    >
                      <ExternalLink className="h-3 w-3" />
                      Lattes: {pessoa.lattes}
                    </a>
                  </div>
                </div>
              ))}
              
              <h3 className="text-xl font-semibold text-primary mt-8">Pesquisadores</h3>
              {todosPesquisadores.filter(p => p.tipo === "Pesquisador").map((pessoa) => (
                <div key={pessoa.nome} className="flex items-start gap-4 p-4 border rounded-lg bg-card">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src={pessoa.imagem} alt={pessoa.nome} />
                    <AvatarFallback>{pessoa.nome.split(' ').map(n => n[0]).join('').slice(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h4 className="font-semibold text-lg">{pessoa.nome}</h4>
                    <p className="text-muted-foreground text-sm mb-2">{pessoa.descricao}</p>
                    <a 
                      href={pessoa.lattes} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-primary hover:underline text-sm"
                    >
                      <ExternalLink className="h-3 w-3" />
                      Lattes: {pessoa.lattes}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Equipe;