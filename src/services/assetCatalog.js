export const CATEGORIES = [
  {
    id: 'vestidos',
    name: 'Vestidos',
    iconClass: 'fa-solid fa-shirt',
    folder: 'vestidos',
    zIndex: 30
  },
  {
    id: 'pelos',
    name: 'Pelo',
    iconClass: 'fa-solid fa-scissors',
    folder: 'pelos',
    zIndex: 40
  },
  {
    id: 'cuerpo',
    name: 'Piel',
    iconClass: 'fa-solid fa-person',
    folder: 'cuerpo',
    zIndex: 10
  },
  {
    id: 'shoes',
    name: 'Zapatos',
    iconClass: 'fa-solid fa-shoe-prints',
    folder: 'shoes',
    zIndex: 20
  }
];

export const ASSET_CATALOG = {
  cuerpo: [
    {
      id: 'cuerpo_1',
      categoryId: 'cuerpo',
      name: 'Tono Claro',
      imagePath: '/img/webp angelic prueba/cuerpo/cuerpo 1.webp',
      thumbnailPath: '/img/webp angelic prueba/cuerpo/cuerpo 1.webp'
    },
    {
      id: 'cuerpo_2',
      categoryId: 'cuerpo',
      name: 'Tono Cálido',
      imagePath: '/img/webp angelic prueba/cuerpo/cuerpo 2.webp',
      thumbnailPath: '/img/webp angelic prueba/cuerpo/cuerpo 2.webp'
    }
  ],
  pelos: [
    {
      id: 'pelo_A1',
      categoryId: 'pelos',
      name: 'Coletas Castaño',
      imagePath: '/img/webp angelic prueba/pelos/pelo_A1.webp',
      thumbnailPath: '/img/webp angelic prueba/pelos/pelo_A1.webp'
    },
    {
      id: 'pelo_A2',
      categoryId: 'pelos',
      name: 'Coletas Rubio',
      imagePath: '/img/webp angelic prueba/pelos/pelo_A2.webp',
      thumbnailPath: '/img/webp angelic prueba/pelos/pelo_A2.webp'
    },
    {
      id: 'pelo_A3',
      categoryId: 'pelos',
      name: 'Coletas Rosa',
      imagePath: '/img/webp angelic prueba/pelos/pelo_A3.webp',
      thumbnailPath: '/img/webp angelic prueba/pelos/pelo_A3.webp'
    },
    {
      id: 'pelo_B1',
      categoryId: 'pelos',
      name: 'Suelto Castaño',
      imagePath: '/img/webp angelic prueba/pelos/pelo_B1.webp',
      thumbnailPath: '/img/webp angelic prueba/pelos/pelo_B1.webp'
    },
    {
      id: 'pelo_B2',
      categoryId: 'pelos',
      name: 'Suelto Rubio',
      imagePath: '/img/webp angelic prueba/pelos/pelo_B2.webp',
      thumbnailPath: '/img/webp angelic prueba/pelos/pelo_B2.webp'
    },
    {
      id: 'pelo_B3',
      categoryId: 'pelos',
      name: 'Suelto Rosa',
      imagePath: '/img/webp angelic prueba/pelos/pelo_B3.webp',
      thumbnailPath: '/img/webp angelic prueba/pelos/pelo_B3.webp'
    }
  ],
  shoes: [
    {
      id: 'shoes_A1',
      categoryId: 'shoes',
      name: 'Zapatos Marrón',
      imagePath: '/img/webp angelic prueba/shoes/shoes_A1.webp',
      thumbnailPath: '/img/webp angelic prueba/shoes/shoes_A1.webp'
    },
    {
      id: 'shoes_A2',
      categoryId: 'shoes',
      name: 'Zapatos Blanco',
      imagePath: '/img/webp angelic prueba/shoes/shoes_A2.webp',
      thumbnailPath: '/img/webp angelic prueba/shoes/shoes_A2.webp'
    }
  ],
  vestidos: [
    {
      id: 'vestido_A',
      categoryId: 'vestidos',
      name: 'Vestido Pastel',
      imagePath: '/img/webp angelic prueba/vestidos/vestido_A.webp',
      thumbnailPath: '/img/webp angelic prueba/vestidos/vestido_A.webp'
    },
    {
      id: 'vestido_B',
      categoryId: 'vestidos',
      name: 'Vestido Elegante',
      imagePath: '/img/webp angelic prueba/vestidos/vestido_B.webp',
      thumbnailPath: '/img/webp angelic prueba/vestidos/vestido_B.webp'
    },
    {
      id: 'vestido_C',
      categoryId: 'vestidos',
      name: 'Vestido Dulce',
      imagePath: '/img/webp angelic prueba/vestidos/vestido_C.webp',
      thumbnailPath: '/img/webp angelic prueba/vestidos/vestido_C.webp'
    }
  ]
};

export function getCategoryById(id) {
  return CATEGORIES.find((cat) => cat.id === id) || CATEGORIES[0];
}

export function getItemsByCategory(categoryId) {
  return ASSET_CATALOG[categoryId] || [];
}

export function getDefaultOutfit() {
  return {
    cuerpo: ASSET_CATALOG.cuerpo[0],
    pelos: null,
    shoes: null,
    vestidos: null
  };
}
