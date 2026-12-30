/* ==========================================================================
   Sabores do Brasil — Archivo único de configuración y catálogo
   Edita aquí el número de WhatsApp, textos, categorías, productos y fotos
   sin necesidad de tocar el diseño ni la lógica del sitio.
   ========================================================================== */

window.SITE_DATA = {
  business: {
    brand: "🇧🇷 Sabores do Brasil",
    brandName: "Sabores do Brasil",
    slogan: "Autenticidade em cada mordida!",
    mainPhrase: "Uma experiência brasileira em Piura!",
    whatsappNumber: "51907277200",
    displayPhone: "907 277 200",
    city: "Piura, Perú",
    // Deja vacío hasta contar con logo oficial; cuando exista, coloca p. ej. "images/logo.png"
    logoPath: "",
    // Campos pendientes de confirmar (no inventar valores):
    // hours: "",
    // pickupAddress: "",
    // deliveryAreas: "",
    // minNoticeDays: "",
    // paymentMethods: "",
    // socialMedia: { instagram: "", facebook: "", tiktok: "" },
    whatsappDefaultGreeting:
      "Hola, Sabores do Brasil. Quisiera consultar precios y disponibilidad.",
    priceNote: "Consulta precios por WhatsApp",
  },

  copy: {
    introduction:
      "Descubre los auténticos sabores de Brasil sin salir de Piura. Ofrecemos una deliciosa variedad de bocaditos salados, pasteles, dulces y postres tradicionales brasileños, elaborados artesanalmente por una persona nativa de Brasil.",
    story:
      "Cada preparación representa un pedacito de la gastronomía brasileña, conservando sus sabores tradicionales y ese toque casero que hace especial cada producto. Nuestro objetivo es compartir la cultura y tradición gastronómica de Brasil mediante preparaciones hechas con dedicación, cariño y pasión.",
    handmadeSealTitle: "Feito com carinho, tradição e sabor brasileiro!",
    handmadeSealText:
      "Todos nuestros productos son preparados artesanalmente por una persona nativa de Brasil, buscando conservar la esencia de las recetas tradicionales y compartir una experiencia gastronómica auténtica. Cada pedido recibe atención y dedicación, porque creemos que la buena gastronomía no solamente se trata de sabores, sino también de tradición, cultura y cariño en cada preparación.",
    orderingIntro:
      "Trabajamos mediante pedidos anticipados para garantizar una correcta organización y preparación de cada solicitud.",
    closingTitle: "Faça seu pedido!",
    closingSubtitle: "Um pedacinho do Brasil para você! 🇧🇷",
    closingText:
      "Llevamos los auténticos sabores brasileños hasta tu mesa, en Piura.",
    contactLabel: "Pedidos e informações:",
    closingButton: "Pedir pelo WhatsApp",
    footer: "Piura, Perú · Pedidos antecipados · Entrega e retirada",
  },

  heroPhotos: [
    {
      src: "images/bolo-de-cenoura-com-cobertura-de-chocolate.webp",
      alt: "Bolo de Cenoura com Cobertura de Chocolate artesanal de Sabores do Brasil",
      label: "Bolo de Cenoura",
    },
    {
      src: "images/coxinha.webp",
      alt: "Coxinhas doradas y crujientes preparadas artesanalmente",
      label: "Coxinhas",
    },
    {
      src: "images/pao-de-queijo.webp",
      alt: "Pão de Queijo brasileño recién horneado",
      label: "Pão de Queijo",
    },
  ],

  categories: [
    {
      id: "salgados",
      name: "Salgados",
      subtitle: "especialidades saladas",
      description:
        "Bocaditos tradicionales brasileños dorados y sabrosos, ideales para compartir o disfrutar en cualquier momento.",
    },
    {
      id: "bolos",
      name: "Bolos",
      subtitle: "tortas y pasteles brasileños",
      description:
        "Pasteles caseros esponjosos y húmedos, preparados siguiendo recetas clásicas de la repostería brasileña.",
    },
    {
      id: "sobremesas",
      name: "Sobremesas",
      subtitle: "postres y dulces brasileños",
      description:
        "Dulces típicos, postres en vaso y galletitas artesanales para acompañar un café o endulzar tus celebraciones.",
    },
  ],

  products: [
    // -------------------- SALGADOS (7) --------------------
    {
      id: "pastel-de-frango",
      category: "salgados",
      name: "Pastel de Frango",
      whatsappName: "Pastel de Frango",
      description:
        "Pastel brasileño de masa fina y crujiente, preparado frito y relleno de pollo sazonado. Una opción deliciosa, ideal para disfrutar en cualquier momento.",
      image: "images/pastel-de-frango.webp",
      objectPosition: "50% 50%",
      alt: "Pastel de Frango brasileño frito de masa fina y crujiente",
    },
    {
      id: "pastel-de-presunto-e-queijo",
      category: "salgados",
      name: "Pastel de Presunto e Queijo",
      whatsappName: "Pastel de Presunto e Queijo",
      description:
        "Pastel tradicional de masa crujiente, relleno de una combinación de jamón y queso derretido. Un clásico de los bocaditos brasileños.",
      image: "images/pastel-de-presunto-e-queijo.webp",
      objectPosition: "50% 50%",
      alt: "Pastel de Presunto e Queijo relleno de jamón y queso derretido",
    },
    {
      id: "pastel-de-carne",
      category: "salgados",
      name: "Pastel de Carne",
      whatsappName: "Pastel de Carne",
      description:
        "Pastel frito de masa fina y dorada, relleno de carne molida sazonada con ingredientes que realzan su sabor.",
      image: "images/pastel-de-carne.webp",
      objectPosition: "50% 50%",
      alt: "Pastel de Carne brasileño dorado y relleno de carne molida",
    },
    {
      id: "coxinhas",
      category: "salgados",
      name: "Coxinhas de Frango ou Carne",
      whatsappName: "Coxinhas",
      description:
        "Uno de los bocaditos más representativos de Brasil. Elaboradas con una masa suave, rellenas de pollo o carne a elección, empanizadas y fritas hasta conseguir una cobertura dorada y crujiente.",
      image: "images/coxinha.webp",
      objectPosition: "50% 62%",
      alt: "Coxinhas brasileñas doradas y crujientes con relleno a elección",
      optionGroup: {
        label: "Elige el relleno",
        choices: [
          { value: "pollo", label: "Pollo" },
          { value: "carne", label: "Carne" },
        ],
      },
    },
    {
      id: "pao-de-queijo",
      category: "salgados",
      name: "Pão de Queijo",
      whatsappName: "Pão de Queijo",
      description:
        "Tradicionales panecillos brasileños elaborados con almidón de yuca y queso. Se caracterizan por su exterior ligeramente dorado y su interior suave, elástico y lleno de sabor.",
      image: "images/pao-de-queijo.webp",
      objectPosition: "50% 50%",
      alt: "Cesta con Pão de Queijo brasileño dorado por fuera y suave por dentro",
    },
    {
      id: "bombas-de-presunto-e-queijo",
      category: "salgados",
      name: "Bombas de Presunto e Queijo",
      whatsappName: "Bombas de Presunto e Queijo",
      description:
        "Deliciosos bocaditos salados de masa suave, rellenos de jamón y queso. Una combinación perfecta para compartir en reuniones, celebraciones o disfrutar como aperitivo.",
      image: "images/bombas-de-presunto-e-queijo.webp",
      objectPosition: "50% 50%",
      alt: "Bombas de Presunto e Queijo de masa suave rellenas de jamón y queso",
    },
    {
      id: "enroladinhos-de-presunto-e-queijo",
      category: "salgados",
      name: "Enroladinhos de Presunto e Queijo",
      whatsappName: "Enroladinhos de Presunto e Queijo",
      description:
        "Rollitos de masa suave rellenos de jamón y queso, preparados para ofrecer una combinación deliciosa en cada bocado. Ideales para meriendas y eventos especiales.",
      image: "images/enroladinhos-de-presunto-e-queijo.webp",
      objectPosition: "50% 50%",
      alt: "Enroladinhos de Presunto e Queijo horneados",
    },

    // -------------------- BOLOS (6) --------------------
    {
      id: "bolo-com-cobertura-de-limao",
      category: "bolos",
      name: "Bolo com Cobertura de Limão",
      whatsappName: "Bolo com Cobertura de Limão",
      description:
        "Pastel esponjoso acompañado de una cobertura dulce de limón, que combina la suavidad de la masa con un agradable toque cítrico.",
      image: "images/bolo-com-cobertura-de-limao.webp",
      objectPosition: "50% 50%",
      alt: "Bolo com Cobertura de Limão esponjoso con glaseado cítrico",
    },
    {
      id: "bolo-de-cenoura-com-cobertura-de-chocolate",
      category: "bolos",
      name: "Bolo de Cenoura com Cobertura de Chocolate",
      whatsappName: "Bolo de Cenoura com Cobertura de Chocolate",
      description:
        "Uno de los clásicos más queridos de Brasil. Pastel de zanahoria de textura suave y esponjosa, acompañado de una deliciosa cobertura de chocolate.",
      image: "images/bolo-de-cenoura-com-cobertura-de-chocolate.webp",
      objectPosition: "50% 50%",
      alt: "Bolo de Cenoura esponjoso cubierto con chocolate brillante",
    },
    {
      id: "bolo-prestigio",
      category: "bolos",
      name: "Bolo Prestígio",
      whatsappName: "Bolo Prestígio",
      description:
        "Pastel inspirado en el tradicional dulce brasileño Prestígio, que combina el intenso sabor del chocolate con un delicioso relleno de coco.",
      image: "images/bolo-prestigio.webp",
      objectPosition: "50% 50%",
      alt: "Bolo Prestígio de chocolate con relleno de coco",
    },
    {
      id: "bolo-de-macaxeira",
      category: "bolos",
      name: "Bolo de Macaxeira",
      whatsappName: "Bolo de Macaxeira",
      description:
        "Pastel tradicional elaborado a base de macaxeira (yuca), conocido por su textura húmeda, consistente y su característico sabor casero.",
      image: "images/bolo-de-macaxeira.webp",
      objectPosition: "50% 50%",
      alt: "Bolo de Macaxeira tradicional de yuca de textura húmeda",
    },
    {
      id: "bolo-de-milho",
      category: "bolos",
      name: "Bolo de Milho",
      whatsappName: "Bolo de Milho",
      description:
        "Pastel brasileño de maíz, con una textura tierna y un sabor dulce y tradicional. Una preparación que recuerda a la repostería casera brasileña.",
      image: "images/bolo-de-milho.webp",
      objectPosition: "50% 50%",
      alt: "Bolo de Milho brasileño tradicional de maíz",
    },
    {
      id: "bolo-de-coco",
      category: "bolos",
      name: "Bolo de Coco",
      whatsappName: "Bolo de Coco",
      description:
        "Pastel elaborado con coco, de textura suave y esponjosa y un delicioso sabor tropical que destaca en cada porción.",
      image: "images/bolo-de-coco.webp",
      objectPosition: "50% 50%",
      alt: "Bolo de Coco suave y esponjoso con coco rallado dorado",
    },

    // -------------------- SOBREMESAS (7) --------------------
    {
      id: "bolo-de-pote-de-chocolate",
      category: "sobremesas",
      name: "Bolo de Pote de Chocolate",
      whatsappName: "Bolo de Pote de Chocolate",
      description:
        "Delicioso postre individual presentado en un recipiente, preparado mediante capas de pastel de chocolate, crema y fruta. Una combinación de diferentes texturas y sabores que se disfruta cucharada a cucharada.",
      image: "images/bolo-de-pote-de-chocolate.webp",
      objectPosition: "50% 50%",
      alt: "Bolo de Pote de Chocolate en capas con crema y fruta",
    },
    {
      id: "bolo-de-pote-de-limao",
      category: "sobremesas",
      name: "Bolo de Pote de Limão",
      whatsappName: "Bolo de Pote de Limão",
      description:
        "Postre individual elaborado en capas de pastel, crema y fruta, con un delicioso sabor a limón. Una alternativa dulce y refrescante para los amantes de los sabores cítricos.",
      image: "images/bolo-de-pote-de-limao.webp",
      objectPosition: "50% 50%",
      alt: "Bolo de Pote de Limão refrescante en capas",
    },
    {
      id: "bala-baiana",
      category: "sobremesas",
      name: "Bala Baiana",
      whatsappName: "Bala Baiana",
      description:
        "Dulce tradicional brasileño con un relleno cremoso de coco y una cobertura exterior de caramelo brillante y crujiente. Su combinación de texturas lo convierte en una especialidad muy característica de la repostería brasileña.",
      image: "images/bala-baiana.webp",
      objectPosition: "50% 50%",
      alt: "Bala Baiana rellena de coco con cubierta de caramelo crujiente",
    },
    {
      id: "morango-do-amor",
      category: "sobremesas",
      name: "Morango do Amor",
      whatsappName: "Morango do Amor",
      description:
        "Fresas frescas enteras cubiertas con una capa de caramelo rojo, brillante y crujiente. Una combinación de frescura y dulzura que destaca tanto por su sabor como por su presentación.",
      image: "images/morango-do-amor.webp",
      objectPosition: "50% 50%",
      alt: "Morango do Amor: fresas frescas cubiertas con caramelo rojo brillante",
    },
    {
      id: "biscoitos-de-maisena",
      category: "sobremesas",
      name: "Biscoitos de Maisena",
      whatsappName: "Biscoitos de Maisena",
      description:
        "Galletitas tradicionales brasileñas elaboradas con almidón de maíz. Se caracterizan por su textura ligera, delicada y ligeramente desmenuzable, perfectas para acompañar un café o disfrutar durante la merienda.",
      image: "images/biscoitos-de-maisena.webp",
      objectPosition: "50% 50%",
      alt: "Biscoitos de Maisena tradicionales brasileños",
    },
    {
      id: "rosquinhas-de-canela",
      category: "sobremesas",
      name: "Rosquinhas de Canela",
      whatsappName: "Rosquinhas de Canela",
      description:
        "Rosquitas dulces con un delicioso toque de canela, de textura agradable y sabor tradicional. Ideales para acompañar bebidas calientes o disfrutar como un pequeño antojo.",
      image: "images/rosquinhas-de-canela.webp",
      objectPosition: "50% 55%",
      alt: "Rosquinhas de Canela dulces glaseadas",
    },
    {
      id: "sonhos-recheados",
      category: "sobremesas",
      name: "Sonhos Recheados",
      whatsappName: "Sonhos Recheados",
      description:
        "Dulces tradicionales brasileños de masa suave y esponjosa, fritos y espolvoreados con azúcar. Disponibles con dos opciones de relleno a elección: crema pastelera (creme de confeiteiro) o dulce de leche (doce de leite).",
      image: "images/sonhos-recheados.webp",
      objectPosition: "50% 50%",
      alt: "Sonhos Recheados con azúcar y relleno de crema pastelera o dulce de leche",
      optionGroup: {
        label: "Elige el relleno",
        choices: [
          { value: "crema pastelera", label: "Crema pastelera" },
          { value: "dulce de leche", label: "Dulce de leche" },
        ],
      },
    },
  ],

  orderingSteps: [
    {
      number: "01",
      title: "Escolha seus produtos.",
      text: "Selecciona los productos de nuestro catálogo que más te gusten.",
    },
    {
      number: "02",
      title: "Informe a quantidade.",
      text: "Indica cuántas unidades o porciones deseas solicitar.",
    },
    {
      number: "03",
      title: "Faça seu pedido com antecedência.",
      text: "El tiempo de anticipación dependerá del producto seleccionado y de la cantidad solicitada.",
    },
    {
      number: "04",
      title: "Escolha a forma de entrega.",
      text: "Puedes coordinar la entrega a domicilio o recoger tu pedido personalmente.",
    },
    {
      number: "05",
      title: "Aproveite os sabores do Brasil!",
      text: "Disfruta de preparaciones brasileñas auténticas, hechas especialmente para ti.",
    },
  ],
};
