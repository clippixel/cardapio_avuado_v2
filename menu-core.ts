import { unstable_cache } from "next/cache";

// --- TIPOS ---
export interface MenuItem {
  id: string;
  name: string;
  category: string;
  description?: string;
  price: number;
  imageUrl?: string;
  available: boolean;
}

export interface MenuCategory {
  name: string;
  items: MenuItem[];
}

export interface MenuData {
  items: MenuItem[];
  categories: MenuCategory[];
}

export interface SiteConfig {
  restaurantName: string;
  whatsappNumber: string;
  whatsappLink?: string;
  address?: string;
  openingHours?: string;
  formularioCupom?: boolean;
}

export interface SiteConfigWithComputed extends SiteConfig {
  whatsappLink: string;
}

// --- CONFIGURAÇÃO E DADOS ---
const SHEET_ID = "1W-m-pU8XvXp_D8t6_9_oR-6oR-6oR-6oR-6oR-6oR-6"; // Exemplo
const SHEET_GID = "0";
const SHEET_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=${SHEET_GID}`;

export const fallbackMenuCsv = `ID,Nome,Categoria,Descrição,Preço,Imagem URL,Disponível
1,Bolinho de Peixe,Entradas,Bolinhos crocantes de tilápia com maionese da casa,R$ 24,90,,Sim
2,Salada Tropical,Entradas,Alface, manga, castanhas e molho cítrico,R$ 19,90,,Sim
3,Filé ao Molho Madeira,Pratos Principais,Filé mignon grelhado acompanhado de purê,R$ 56,00,,Sim
4,Risoto de Camarão,Pratos Principais,Risoto cremoso de camarão com toques de limão siciliano,R$ 62,50,,Sim
5,Pavê de Chocolate,Sobremesas,Creme de chocolate artesanal com farofa crocante,R$ 18,00,,Sim
6,Limonada da Casa,Bebidas,Limonada suíça com hortelã fresca,R$ 12,00,,Sim`;

// --- UTILITÁRIOS CSV ---
function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') inQuotes = !inQuotes;
    else if (char === "," && !inQuotes) {
      result.push(current);
      current = "";
    } else current += char;
  }
  result.push(current);
  return result;
}

function splitCsvRows(csv: string): string[] {
  const rows: string[] = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < csv.length; i++) {
    const char = csv[i];
    if (char === '"') inQuotes = !inQuotes;
    if ((char === "\n" || char === "\r") && !inQuotes) {
      if (current) rows.push(current);
      current = "";
      if (char === "\r" && csv[i + 1] === "\n") i++;
    } else current += char;
  }
  if (current) rows.push(current);
  return rows;
}

// --- SERVIÇOS ---
export async function getMenuData(): Promise<MenuData> {
  const buildMenuItems = (csv: string): MenuItem[] => {
    const [header, ...rows] = splitCsvRows(csv).filter(l => l.trim());
    if (!header) return [];
    const items = rows.map(row => {
      const cols = parseCsvLine(row);
      return {
        id: cols[0] || Math.random().toString(),
        name: cols[1] || "Produto",
        category: cols[2] || "Geral",
        description: cols[3],
        price: parseFloat((cols[4] || "0").replace(/[R$\s.]/g, "").replace(",", ".")),
        imageUrl: cols[5],
        available: (cols[6] || "Sim").toLowerCase().includes("sim")
      } as MenuItem;
    }).filter(i => i.available);
    
    const categoriesMap = new Map<string, MenuItem[]>();
    items.forEach(item => {
      const cat = item.category || "Geral";
      if (!categoriesMap.has(cat)) categoriesMap.set(cat, []);
      categoriesMap.get(cat)!.push(item);
    });

    return {
      items,
      categories: Array.from(categoriesMap.entries()).map(([name, items]) => ({ name, items }))
    };
  };

  try {
    // Simulação de fetch ou fallback
    return buildMenuItems(fallbackMenuCsv);
  } catch (e) {
    return buildMenuItems(fallbackMenuCsv);
  }
}

export async function getSiteConfig(): Promise<SiteConfigWithComputed> {
  const config: SiteConfig = {
    restaurantName: "Menu Digital",
    whatsappNumber: "5511999999999",
    formularioCupom: false
  };
  return {
    ...config,
    whatsappLink: `https://wa.me/${config.whatsappNumber}`
  };
}
