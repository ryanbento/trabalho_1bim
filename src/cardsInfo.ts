export interface ICard {
  name: string;
  image: string;
  mordida: number;
  velocidade: number;
  peso: number;
  tamanho: number;
  raridade: string;
}

export const cartas: ICard[] = [
  // 🟡 LENDÁRIOS (1, 2, 3)
  {
    name: "Urso-pardo",
    image: "https://wallpapers.com/images/hd/funny-bear-pictures-wm9wk5tknjw6ppwp.jpg",
    mordida: 1160,
    velocidade: 56,
    peso: 330,
    tamanho: 2.2,
    raridade: "lendario",
  },
  {
    name: "Hipopótamo",
    image: "https://recreio.com.br/wp-content/uploads/legacy/2020/08/07/hipopotamo-1223752.jpg",
    mordida: 1800,
    velocidade: 30,
    peso: 2000,
    tamanho: 4,
    raridade: "lendario",
  },
  {
    name: "Urso-polar",
    image: "https://static.todamateria.com.br/upload/ur/so/urso-polar-og.jpg",
    mordida: 1050,
    velocidade: 40,
    peso: 650,
    tamanho: 2.8,
    raridade: "lendario",
  },

  {
    name: "Leopardo",
    image: "https://cdn0.peritoanimal.com.br/pt/razas/9/1/8/leopardo-de-amur_819_0_600.jpg",
    mordida: 310,
    velocidade: 58,
    peso: 60,
    tamanho: 1.2,
    raridade: "raro",
  },
  {
    name: "Hiena",
    image: "https://thumbs.dreamstime.com/b/hiena-manchada-fam%C3%ADlia-no-selvagem-122874181.jpg",
    mordida: 1100,
    velocidade: 60,
    peso: 60,
    tamanho: 1.2,
    raridade: "raro",
  },
  {
    name: "Lobo-cinzento",
    image: "https://meusanimais.com.br/wp-content/uploads/2018/11/lobo-cinzento-caracteristicas.jpg",
    mordida: 400,
    velocidade: 55,
    peso: 40,
    tamanho: 1.4,
    raridade: "raro",
  },

  {
    name: "Leão",
    image: "https://static.todamateria.com.br/upload/le/ao/leaojuba-cke.jpg",
    mordida: 650,
    velocidade: 80,
    peso: 220,
    tamanho: 2.2,
    raridade: "comum",
  },
  {
    name: "Tigre",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQYCsvgomywOjttsmpnvgIlpVQrU25HsSITA&s",
    mordida: 1050,
    velocidade: 65,
    peso: 220,
    tamanho: 2.8,
    raridade: "comum",
  },
  {
    name: "Onça-pintada",
    image: "https://img.odcdn.com.br/wp-content/uploads/2025/01/4-24-1920x1080.jpg",
    mordida: 1500,
    velocidade: 80,
    peso: 70,
    tamanho: 1.6,
    raridade: "comum",
  },
  {
    name: "Caracal",
    image: "https://classic.exame.com/wp-content/uploads/2025/04/1200px-Caracal_Caracal-001.jpg",
    mordida: 200,
    velocidade: 80,
    peso: 16,
    tamanho: 3,
    raridade: "comum",
  },
];