import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
const Navigation = () => {
  const location = useLocation();
  const navItems = [{
    href: "/",
    label: "Sobre o NEHO"
  }, {
    href: "/equipe",
    label: "Equipe e Pesquisadores"
  }, {
    href: "/acervo",
    label: "Acervo"
  }, {
    href: "/noticias",
    label: "Notícias"
  }, {
    href: "/contato",
    label: "Contato"
  }];
  return <header className="sticky top-0 z-50 w-full border-b bg-header-bg backdrop-blur supports-[backdrop-filter]:bg-header-bg/95">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col items-center space-y-4">
          <div className="flex items-center justify-center space-x-4">
            <img src="/images/logo-uerj.png" alt="UERJ - Universidade do Estado do Rio de Janeiro" className="h-16 w-auto" />
            <img src="/images/logo-nehovidas.png" alt="NEHO - Núcleo de Estudos em História Oral Vidas em Movimento" className="h-16 w-auto" />
          </div>
          
        </div>
        
        <NavigationMenu className="mx-auto mt-6">
          <NavigationMenuList className="flex-wrap justify-center">
            {navItems.map(item => <NavigationMenuItem key={item.href}>
                <NavigationMenuLink asChild>
                  <Link to={item.href} className={cn("group inline-flex h-10 w-max items-center justify-center rounded-md bg-white/10 text-white px-4 py-2 text-sm font-medium transition-colors hover:bg-white/20 hover:text-white focus:bg-white/20 focus:text-white focus:outline-none disabled:pointer-events-none disabled:opacity-50", location.pathname === item.href && "bg-white/20 text-white font-bold")}>
                    {item.label}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>)}
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </header>;
};
export default Navigation;