// Drinks.js
import BlueberrySmoothie from "../assets/BlueberrySmoothie.png";
import StrawberrySmoothie from "../assets/StrawberrySmoothie.png";
import PassionSmoothie from "../assets/PassionSmoothie.jpg";
import BanaSmoothie from "../assets/BanaSmoothie.png";
import PineappleSmoothie from "../assets/PineappleSmoothie.png";
import PeachSmoothie from "../assets/PeachSmoothie.png";
import MixberrySmoothie from "../assets/MixberrySmoothie.png";
import MangoSmoothie from "../assets/MangoSmoothie.png";
import KiwiSmoothie from "../assets/KiwiSmoothie.png";
import CoconuntSmoothie from "../assets/CoconuntSmoothie.png";
import ChocolateBananaSmoothie from "../assets/ChocolateBananaSmothie.png";
import AvocadoSmoothie from "../assets/AvocadoSmoothie.png";

// Matcha images
import IceMatchaClassic from "../assets/IceMatchaClassic.png";
import StrawberryIceMatcha from "../assets/StrawberryIceMatcha.png";
import MangoIceMatcha from "../assets/MangoIceMatcha.png";
import MatchaLatteIce from "../assets/MatchaLatteIce.png";
import CoconutIceMatcha from "../assets/CoconutIceMatcha.png";

// Soda images
import StrawberrySoda from "../assets/StrawberrySoda.png";
import BlueberrySoda from "../assets/BlueberrySoda.png";
import LemonSoda from "../assets/LemonSoda.png";
import MangoSoda from "../assets/MangoSoda.png";
import PeachSoda from "../assets/PeachSoda.png";
import GreenAppleSoda from "../assets/GreenAppleSoda.png";
import PassionFruitSoda from "../assets/PassionFruitSoda.png";
import LycheeSoda from "../assets/LycheeSoda.png";
import MixedFruitSoda from "../assets/MixedFruitSoda.png";
import PineappleSoda from "../assets/PineappleSoda.png";
import OrangeSoda from "../assets/OrangeSoda.png";
import WatermelonSoda from "../assets/WatermelonSoda.png";

// Ice Coffee
import Mocha from "../assets/Mocha.png";
import Cappuccino from "../assets/Cappuccino.png";
import Latte from "../assets/Latte.png";
import Espresso from "../assets/Espresso.png";

// Hot Coffee
import FlatWhiteHot from "../assets/FlatWhiteHot.png";
import MacchiatoHot from "../assets/MacchiatoHot.png";
import MochaHot from "../assets/MochaHot.png";
import CappuccinoHot from "../assets/CappuccinoHot.png";
import AmericanoHot from "../assets/AmericanoHot.png";
import EspressoHot from "../assets/EspressoHot.png";
import GreenTeaHot from "../assets/GreenTeaHot.png";
import LatteHot from "../assets/LatteHot.png";
const Drinks = [
  // Smoothies
  {
    id: 1,
    title: "Strawberry Smoothie",
    description: "Sweet, creamy smoothie made with fresh strawberries and ice.",
    price: 4.5,
    category: "Smoothie",
    image: StrawberrySmoothie,
  },
  {
    id: 2,
    title: "Blueberry Smoothie",
    description:
      "Refreshing blueberry smoothie with a creamy yogurt base and fresh blueberries.",
    price: 4.6,
    category: "Smoothie",
    image: BlueberrySmoothie,
    rank: "Top"
  },
  {
    id: 3,
    title: "Passion Fruit Smoothie",
    description:
      "Tropical smoothie with tangy passion fruit and creamy yogurt base.",
    price: 4.7,
    category: "Smoothie",
    image: PassionSmoothie,
    rank: "Top"
  },
  {
    id: 4,
    title: "Mango Smoothie",
    description: "Sweet mango blended into a smooth and creamy tropical drink.",
    price: 4.8,
    category: "Smoothie",
    image: MangoSmoothie,
    rank:"New"
  },
  {
    id: 5,
    title: "Pineapple Smoothie",
    description: "Refreshing pineapple smoothie with a hint of coconut milk.",
    price: 4.6,
    category: "Smoothie",
    image: PineappleSmoothie,
    rank: "Top"
  },
  {
    id: 6,
    title: "Banana Smoothie",
    description: "Creamy banana smoothie with a touch of honey and milk.",
    price: 4.5,
    category: "Smoothie",
    image: BanaSmoothie,
  },
  {
    id: 7,
    title: "Mixed Berry Smoothie",
    description:
      "A blend of strawberries, blueberries, and raspberries for a fruity punch.",
    price: 4.7,
    category: "Smoothie",
    image: MixberrySmoothie,
  },
  {
    id: 8,
    title: "Kiwi Smoothie",
    description: "Tangy kiwi smoothie mixed with a creamy yogurt base.",
    price: 4.6,
    category: "Smoothie",
    image: KiwiSmoothie,
    
  },
  {
    id: 9,
    title: "Peach Smoothie",
    description: "Sweet peach blended into a smooth, refreshing drink.",
    price: 4.5,
    category: "Smoothie",
    image: PeachSmoothie,
    rank: "Top"
  },
  {
    id: 10,
    title: "Coconut Smoothie",
    description: "Creamy coconut smoothie with a tropical flavor twist.",
    price: 4.8,
    category: "Smoothie",
    image: CoconuntSmoothie,
  },
  {
    id: 11,
    title: "Avocado Smoothie",
    description:
      "Rich and creamy avocado smoothie, perfect for a healthy treat.",
    price: 4.9,
    category: "Smoothie",
    image: AvocadoSmoothie,
  
  },
  {
    id: 12,
    title: "Chocolate Banana Smoothie",
    description:
      "Sweet chocolate blended with creamy banana for a dessert-style smoothie.",
    price: 5.0,
    category: "Smoothie",
    image: ChocolateBananaSmoothie,
      rank:"New"
  },

  // Matcha
  {
    id: 13,
    title: "Ice Matcha Classic",
    description: "Smooth and refreshing iced matcha blended with creamy milk.",
    price: 10,
    category: "Matcha",
    image: IceMatchaClassic,
    rank: "Top"
  },
  {
    id: 14,
    title: "Strawberry Ice Matcha",
    description:
      "Sweet strawberry mixed with creamy iced matcha and fresh milk.",
    price: 10,
    category: "Matcha",
    image: StrawberryIceMatcha,
      rank:"New"
  },
  {
    id: 15,
    title: "Mango Ice Matcha",
    description: "Fresh mango blended with smooth iced matcha and creamy milk.",
    price: 10,
    category: "Matcha",
    image: MangoIceMatcha,
  },
  {
    id: 16,
    title: "Matcha Latte Ice",
    description:
      "Creamy iced matcha latte with rich and smooth green tea flavor.",
    price: 10,
    category: "Matcha",
    image: MatchaLatteIce,
    rank: "Top"
  },
  {
    id: 17,
    title: "Coconut Ice Matcha",
    description: "Refreshing iced matcha combined with creamy coconut milk.",
    price: 10,
    category: "Matcha",
    image: CoconutIceMatcha,
    
  },

  // Soda
  {
    id: 18,
    title: "Strawberry Soda",
    description:
      "Sweet strawberry soda with refreshing bubbles and fruity flavor.",
    price: 3.5,
    category: "Soda",
    image: StrawberrySoda,
    rank: "Top"
  },
  {
    id: 19,
    title: "Blueberry Soda",
    description: "Cool blueberry soda with sparkling bubbles and fresh taste.",
    price: 3.6,
    category: "Soda",
    image: BlueberrySoda,
  },
  {
    id: 20,
    title: "Lemon Soda",
    description: "Tangy lemon soda, light, bubbly, and perfect for hot days.",
    price: 3.2,
    category: "Soda",
    image: LemonSoda,
    rank: "Top"
  },
  {
    id: 21,
    title: "Mango Soda",
    description: "Sweet mango soda with refreshing tropical flavor.",
    price: 3.7,
    category: "Soda",
    image: MangoSoda,
      rank:"New",
      promotion: "20% Off"
  },
  {
    id: 22,
    title: "Peach Soda",
    description: "Smooth peach soda with light sweetness and bubbles.",
    price: 3.5,
    category: "Soda",
    image: PeachSoda,
      rank:"New"
  },
  {
    id: 23,
    title: "Green Apple Soda",
    description: "Crisp green apple soda with a refreshing tangy taste.",
    price: 3.6,
    category: "Soda",
    image: GreenAppleSoda,
      rank:"New",
      promotion: "20% Off"
  },
  {
    id: 24,
    title: "Passion Fruit Soda",
    description: "Tropical passion fruit soda with sparkling refreshment.",
    price: 3.8,
    category: "Soda",
    image: PassionFruitSoda,
    promotion: "20% Off"
  },
  {
    id: 25,
    title: "Lychee Soda",
    description: "Sweet lychee soda with light floral fruity flavor.",
    price: 3.7,
    category: "Soda",
    image: LycheeSoda,
  },
  {
    id: 26,
    title: "Watermelon Soda",
    description: "Refreshing watermelon soda perfect for summer days.",
    price: 3.5,
    category: "Soda",
    image: WatermelonSoda,
  },
  {
    id: 27,
    title: "Orange Soda",
    description: "Classic orange soda with bright citrus flavor.",
    price: 3.3,
    category: "Soda",
    image: OrangeSoda,
  },
  {
    id: 28,
    title: "Pineapple Soda",
    description: "Tropical pineapple soda with sweet bubbly taste.",
    price: 3.6,
    category: "Soda",
    image: PineappleSoda,
  },
  {
    id: 29,
    title: "Mixed Fruit Soda",
    description: "Colorful mixed fruit soda with refreshing sparkling taste.",
    price: 3.9,
    category: "Soda",
    image: MixedFruitSoda,
  },
  // Ice coffee
  {
    id: 30,
    title: "Espresso",
    description: "Strong and bold espresso shot, perfect to wake you up.",
    price: 3.5,
    category: "Coffee",
    image: Espresso,
  },
  {
    id: 31,
    title: "Latte",
    description: "Smooth and creamy latte with steamed milk and espresso.",
    price: 4.0,
    category: "Coffee",
    image: Latte,
  },
  {
    id: 32,
    title: "Cappuccino",
    description:
      "Classic cappuccino with rich foam and balanced espresso flavor.",
    price: 4.2,
    category: "Coffee",
    image: Cappuccino,
  },
  {
    id: 33,
    title: "Mocha",
    description:
      "Chocolatey mocha with espresso and steamed milk, a dessert in a cup.",
    price: 4.5,
    category: "Coffee",
    image: Mocha,
      rank:"New"
  },
  // hot coffee

  {
    id: 34,
    title: "Hot Latte",
    description: "Creamy hot latte with steamed milk and espresso.",
    price: 4.0,
    category: "Hot Coffee",
    image: LatteHot,
  },

  {
    id: 35,
    title: "Hot Green Tea",
    description: "Fresh and healthy hot green tea, perfect for relaxing.",
    price: 3.2,
    category: "Hot",
    image: GreenTeaHot,
  },
  {
    id: 36,
    title: "Espresso",
    description:
      "Strong, concentrated espresso, perfect for a quick energy boost.",
    price: 3.5,
    category: "Hot Coffee",
    image: EspressoHot,
  },
  {
    id: 37,
    title: "Americano",
    description: "Espresso diluted with hot water, smooth and easy to drink.",
    price: 3.7,
    category: "Hot Coffee",
    image: AmericanoHot,
  },
  {
    id: 38,
    title: "Latte",
    description: "Creamy hot latte with steamed milk and a touch of foam.",
    price: 4.0,
    category: "Hot Coffee",
    image: LatteHot,
  },
  {
    id: 39,
    title: "Cappuccino",
    description:
      "Classic cappuccino with equal parts espresso, milk, and foam.",
    price: 4.2,
    category: "Hot Coffee",
    image: CappuccinoHot,
      rank:"New"
  },
  {
    id: 40,
    title: "Mocha",
    description:
      "Chocolatey mocha with espresso and steamed milk, a dessert in a cup.",
    price: 4.5,
    category: "Hot Coffee",
    image: MochaHot,
  },
  {
    id: 41,
    title: "Flat White",
    description: "Smooth espresso with microfoam milk, velvety and rich.",
    price: 4.0,
    category: "Hot Coffee",
    image: FlatWhiteHot,
  },
  {
    id: 42,
    title: "Macchiato",
    description:
      "Espresso stained with a small amount of milk, strong and flavorful.",
    price: 3.8,
    category: "Hot Coffee",
    image: MacchiatoHot,
  },
];

export default Drinks;
