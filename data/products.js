
import imgPlainBlackTshirt from "../src/assets/products/plain-black-tshirt.jpg";
import imgPlainWhiteTshirt from "../src/assets/products/plain-white-tshirt.avif";
import imgNavyBlueTshirt from "../src/assets/products/navy-blue-tshirt.jpg";
import imgDarkGreenTshirt from "../src/assets/products/dark-green-tshirt.jpg";
import imgCreamTshirt from "../src/assets/products/cream-tshirt.jpg";
import imgBlackPolo from "../src/assets/products/black-polo.png";
import imgWhitePolo from "../src/assets/products/white-polo.jpg";
import imgLightBlueShortSleeveShirt from "../src/assets/products/light-blue-short-sleeve-shirt.webp";
import imgLightBlueLongSleeveShirt from "../src/assets/products/light-blue-long-sleeve-shirt.avif";
import imgBlackDottedShirt from "../src/assets/products/black-dotted-shirt.webp";
import imgBlueCheckedShirt from "../src/assets/products/blue-checked-shirt.webp";
import imgPlainWhiteShirt from "../src/assets/products/plain-white-shirt.jpg";
import imgBeigeChinos from "../src/assets/products/beige-chinos.webp";
import imgGreyTrousers from "../src/assets/products/grey-trousers.jpg";
import imgBlackTrousers from "../src/assets/products/black-trousers.webp";
import imgBlueJeans from "../src/assets/products/blue-jeans.jpg";
import imgBlackJeans from "../src/assets/products/black-jeans.avif";
import imgCreamShorts from "../src/assets/products/cream-shorts.jpg";
import imgBlackHoodie from "../src/assets/products/black-hoodie.webp";
import imgGreyHoodie from "../src/assets/products/grey-hoodie.avif";
import imgBeigeHoodie from "../src/assets/products/beige-hoodie.webp";
import imgOliveJacket from "../src/assets/products/olive-jacket.jpg";
import imgBlackDenimJacket from "../src/assets/products/black-denim-jacket.jpg";
import imgWhiteSneakers from "../src/assets/products/white-sneakers.webp";
import imgBlackRunningShoes from "../src/assets/products/black-running-shoes.jpg";
import imgBrownLeatherShoes from "../src/assets/products/brown-leather-shoes.webp";
import imgBlackLoafers from "../src/assets/products/black-loafers.webp";
import imgBrownLoafers from "../src/assets/products/brown-loafers.jpg";
import imgBlackLeatherBoots from "../src/assets/products/black-leather-boots.png";
import imgBlackGoldWatch from "../src/assets/products/black-gold-watch.webp";
import imgSilverBlackChronograph from "../src/assets/products/silver-black-chronograph.avif";
import imgSilverChronographWatch from "../src/assets/products/silver-chronograph-watch.jpg";
import imgBlackMinimalWatch from "../src/assets/products/black-minimal-watch.jpg";
import imgBlackChronographWatch from "../src/assets/products/black-chronograph-watch.webp";
import imgBlackLeatherChronograph from "../src/assets/products/black-leather-chronograph.webp";
import imgBrownLeatherWatch from "../src/assets/products/brown-leather-watch.webp";
import imgSilverSeikoWatch from "../src/assets/products/silver-seiko-watch.jpg";
import imgBlackWallet from "../src/assets/products/black-wallet.jpg";
import imgBrownWallet from "../src/assets/products/brown-wallet.webp";
import imgBlackBelt from "../src/assets/products/black-belt.jpg";
import imgBrownBelt from "../src/assets/products/brown-belt.jpg";
import imgSilverChain from "../src/assets/products/silver-chain.webp";
import imgBlackChain from "../src/assets/products/black-chain.jpg";
import imgBlackSunglasses from "../src/assets/products/black-sunglasses.jpg";
import imgBrownSunglasses from "../src/assets/products/brown-sunglasses.avif";

// Available clothing sizes.
const clothingSizes = ["XS", "S", "M", "L", "XL", "XXL"];

// Available European shoe sizes.
const shoeSizes = [39, 40, 41, 42, 43, 44, 45];

// Product data used by the Home, Shop, Details and Cart pages.
const products = [
  {
    id: 21,
    name: "Beige Hoodie",
    price: 55,
    category: "Clothing",
    image: imgBeigeHoodie,
    description:
      "A beige hoodie with a relaxed, understated look. Its neutral colour makes it easy to pair with jeans, trousers and casual outfits.",
    sizeLabel: "Size",
    sizeOptions: clothingSizes,
  },
  {
    id: 2,
    name: "Plain White T-Shirt",
    price: 25,
    category: "Clothing",
    image: imgPlainWhiteTshirt,
    description:
      "A clean white T-shirt with a simple design and versatile colour. An easy match for denim, chinos and casual layers.",
    sizeLabel: "Size",
    sizeOptions: clothingSizes,
  },
  {
    id: 3,
    name: "Navy Blue T-Shirt",
    price: 28,
    category: "Clothing",
    image: imgNavyBlueTshirt,
    description:
      "A classic navy blue T-shirt with a minimal design. Its deep colour works well with light or dark trousers.",
    sizeLabel: "Size",
    sizeOptions: clothingSizes,
  },
  {
    id: 4,
    name: "Dark Green T-Shirt",
    price: 28,
    category: "Clothing",
    image: imgDarkGreenTshirt,
    description:
      "A dark green T-shirt with a rich, understated colour. A versatile piece for relaxed outfits and simple everyday styling.",
    sizeLabel: "Size",
    sizeOptions: clothingSizes,
  },
  {
    id: 5,
    name: "Cream T-Shirt",
    price: 28,
    category: "Clothing",
    image: imgCreamTshirt,
    description:
      "A cream T-shirt with a soft neutral appearance and clean styling. Its subtle colour pairs naturally with beige, brown and denim.",
    sizeLabel: "Size",
    sizeOptions: clothingSizes,
  },
  {
    id: 6,
    name: "Black Polo Shirt",
    price: 32,
    category: "Clothing",
    image: imgBlackPolo,
    description:
      "A black polo shirt combining a classic collar with a smart, simple design. A versatile choice between casual and smart-casual outfits.",
    sizeLabel: "Size",
    sizeOptions: clothingSizes,
  },
  {
    id: 7,
    name: "White Polo Shirt",
    price: 32,
    category: "Clothing",
    image: imgWhitePolo,
    description:
      "A white polo shirt with a classic collar and a fresh, timeless appearance. Easy to style with chinos, jeans or tailored trousers.",
    sizeLabel: "Size",
    sizeOptions: clothingSizes,
  },
  {
    id: 8,
    name: "Light Blue Short-Sleeve Shirt",
    price: 36,
    category: "Clothing",
    image: imgLightBlueShortSleeveShirt,
    description:
      "A light blue short-sleeve shirt with a fresh, relaxed appearance. Its lighter colour makes it a versatile option for warm-weather outfits.",
    sizeLabel: "Size",
    sizeOptions: clothingSizes,
  },
  {
    id: 9,
    name: "Light Blue Long-Sleeve Shirt",
    price: 38,
    category: "Clothing",
    image: imgLightBlueLongSleeveShirt,
    description:
      "A light blue long-sleeve shirt with a clean, versatile look. Suitable for both smart-casual combinations and more relaxed styling.",
    sizeLabel: "Size",
    sizeOptions: clothingSizes,
  },
  {
    id: 10,
    name: "Black Dotted Shirt",
    price: 40,
    category: "Clothing",
    image: imgBlackDottedShirt,
    description:
      "A black shirt featuring a dotted pattern that adds detail without making the overall look too bold. A distinctive alternative to a plain shirt.",
    sizeLabel: "Size",
    sizeOptions: clothingSizes,
  },
  {
    id: 11,
    name: "Tan & Black Checked Shirt",
    price: 42,
    category: "Clothing",
    image: imgBlueCheckedShirt,
    description:
      "A checked shirt combining tan and black tones. Its contrasting pattern adds character to denim and neutral-coloured trousers.",
    sizeLabel: "Size",
    sizeOptions: clothingSizes,
  },
  {
    id: 12,
    name: "Plain White Shirt",
    price: 38,
    category: "Clothing",
    image: imgPlainWhiteShirt,
    description:
      "A plain white shirt with a clean and timeless appearance. Its simple design makes it suitable for smart and casual combinations.",
    sizeLabel: "Size",
    sizeOptions: clothingSizes,
  },
  {
    id: 13,
    name: "Beige Chinos",
    price: 45,
    category: "Clothing",
    image: imgBeigeChinos,
    description:
      "Beige chinos with a smart-casual look and a versatile neutral colour. They pair particularly well with polo shirts, shirts and darker tops.",
    sizeLabel: "Size",
    sizeOptions: clothingSizes,
  },
  {
    id: 14,
    name: "Grey Dress Pants",
    price: 48,
    category: "Clothing",
    image: imgGreyTrousers,
    description:
      "Grey dress pants with a refined, tailored appearance. Their neutral shade makes them easy to coordinate with formal shirts and smart footwear.",
    sizeLabel: "Size",
    sizeOptions: clothingSizes,
  },
  {
    id: 15,
    name: "Black Trousers",
    price: 48,
    category: "Clothing",
    image: imgBlackTrousers,
    description:
      "Black trousers with a versatile, understated appearance. A practical choice for outfits ranging from smart casual to more formal styling.",
    sizeLabel: "Size",
    sizeOptions: clothingSizes,
  },
  {
    id: 16,
    name: "Blue Jeans",
    price: 50,
    category: "Clothing",
    image: imgBlueJeans,
    description:
      "Blue denim jeans with a classic look and easy styling. Their timeless colour works with T-shirts, shirts and casual footwear.",
    sizeLabel: "Size",
    sizeOptions: clothingSizes,
  },
  {
    id: 17,
    name: "Black Jeans",
    price: 52,
    category: "Clothing",
    image: imgBlackJeans,
    description:
      "Black denim jeans offering a darker alternative to classic blue denim. Pair them with light shirts, hoodies or simple everyday tops.",
    sizeLabel: "Size",
    sizeOptions: clothingSizes,
  },
  {
    id: 18,
    name: "Cream Shorts",
    price: 30,
    category: "Clothing",
    image: imgCreamShorts,
    description:
      "Cream shorts with a light, neutral look. Their simple colour makes them easy to pair with T-shirts, polos and casual summer footwear.",
    sizeLabel: "Size",
    sizeOptions: clothingSizes,
  },
  {
    id: 19,
    name: "Black Hoodie",
    price: 55,
    category: "Clothing",
    image: imgBlackHoodie,
    description:
      "A black hoodie with a classic casual appearance. Its versatile dark colour makes it an easy match for jeans, joggers and everyday layers.",
    sizeLabel: "Size",
    sizeOptions: clothingSizes,
  },
  {
    id: 20,
    name: "Grey Hoodie",
    price: 55,
    category: "Clothing",
    image: imgGreyHoodie,
    description:
      "A grey hoodie with a simple, relaxed style. Its neutral tone works well with black jeans, blue denim and other casual pieces.",
    sizeLabel: "Size",
    sizeOptions: clothingSizes,
  },
  {
    id: 1,
    name: "Plain Black T-Shirt",
    price: 25,
    category: "Clothing",
    image: imgPlainBlackTshirt,
    description:
      "A plain black T-shirt with a clean, minimal appearance. Its versatile colour makes it a reliable match for almost any casual outfit.",
    sizeLabel: "Size",
    sizeOptions: clothingSizes,
  },
  {
    id: 22,
    name: "Olive Field Jacket",
    price: 68,
    category: "Clothing",
    image: imgOliveJacket,
    description:
      "An olive field jacket with a utility-inspired style. Its earthy colour and structured outerwear look pair well with denim and neutral layers.",
    sizeLabel: "Size",
    sizeOptions: clothingSizes,
  },
  {
    id: 23,
    name: "Black Denim Jacket",
    price: 70,
    category: "Clothing",
    image: imgBlackDenimJacket,
    description:
      "A black denim jacket with a classic outerwear look. Its dark denim style works well over T-shirts and casual shirts.",
    sizeLabel: "Size",
    sizeOptions: clothingSizes,
  },
  {
    id: 24,
    name: "White Sneakers",
    price: 65,
    category: "Shoes",
    image: imgWhiteSneakers,
    description:
      "White sneakers with a clean, versatile design. Their simple colour makes them easy to pair with jeans, chinos and casual outfits.",
    sizeLabel: "EU Size",
    sizeOptions: shoeSizes,
  },
  {
    id: 25,
    name: "Black & White Running Shoes",
    price: 60,
    category: "Shoes",
    image: imgBlackRunningShoes,
    description:
      "Running shoes featuring a contrasting black and white design. Their sporty appearance makes them a natural choice for active, casual styling.",
    sizeLabel: "EU Size",
    sizeOptions: shoeSizes,
  },
  {
    id: 26,
    name: "Brown Leather Dress Shoes",
    price: 78,
    category: "Shoes",
    image: imgBrownLeatherShoes,
    description:
      "Brown leather dress shoes with a refined finish and a classic formal appearance. Their warm colour pairs well with navy, grey and beige trousers.",
    sizeLabel: "EU Size",
    sizeOptions: shoeSizes,
  },
  {
    id: 27,
    name: "Black Loafers",
    price: 72,
    category: "Shoes",
    image: imgBlackLoafers,
    description:
      "Black loafers offering a smart slip-on style with a clean, versatile appearance. Easy to combine with dress pants, chinos and smart-casual outfits.",
    sizeLabel: "EU Size",
    sizeOptions: shoeSizes,
  },
  {
    id: 28,
    name: "Brown Casual Loafers",
    price: 70,
    category: "Shoes",
    image: imgBrownLoafers,
    description:
      "Brown casual loafers with a relaxed yet polished look. Their warm tone works particularly well with beige chinos and blue denim.",
    sizeLabel: "EU Size",
    sizeOptions: shoeSizes,
  },
  {
    id: 29,
    name: "Black Leather Boots",
    price: 85,
    category: "Shoes",
    image: imgBlackLeatherBoots,
    description:
      "Black leather boots featuring a lace-up design, a smooth leather upper and a chunky textured outsole. Their strong silhouette adds a rugged finish to casual and smart-casual outfits.",
    sizeLabel: "EU Size",
    sizeOptions: shoeSizes,
  },
  {
    id: 30,
    name: "Black & Gold Watch",
    price: 95,
    category: "Watches",
    image: imgBlackGoldWatch,
    description:
      "A striking black-and-gold watch design that combines a dark appearance with contrasting gold-tone details. A distinctive accessory for both casual and dressed-up outfits.",
  },
  {
    id: 31,
    name: "Silver Stainless-Steel Chronograph Watch",
    price: 140,
    category: "Watches",
    image: imgSilverBlackChronograph,
    description:
      "A silver stainless-steel chronograph watch with a detailed multi-register dial. Its metallic finish and chronograph styling create a refined, technical look.",
  },
  {
    id: 32,
    name: "Silver Chronograph Watch",
    price: 125,
    category: "Watches",
    image: imgSilverChronographWatch,
    description:
      "A silver chronograph-style watch with a detailed dial and a polished metallic appearance. A versatile design for smart and everyday outfits.",
  },
  {
    id: 33,
    name: "Black Minimal Watch",
    price: 90,
    category: "Watches",
    image: imgBlackMinimalWatch,
    description:
      "A black minimal watch with a clean, understated design. Its simple appearance makes it an easy accessory for both casual and formal styling.",
  },
  {
    id: 34,
    name: "Black Chronograph Watch",
    price: 120,
    category: "Watches",
    image: imgBlackChronographWatch,
    description:
      "A black chronograph-style watch with a detailed dial and a bold dark finish. Its sporty detailing gives it a distinctive wrist presence.",
  },
  {
    id: 35,
    name: "Black Leather-Strap Chronograph Watch",
    price: 130,
    category: "Watches",
    image: imgBlackLeatherChronograph,
    description:
      "A chronograph-style watch paired with a black leather strap. The combination of a detailed dial and dark strap creates a classic, refined look.",
  },
  {
    id: 36,
    name: "Brown Leather-Strap Watch",
    price: 85,
    category: "Watches",
    image: imgBrownLeatherWatch,
    description:
      "A watch featuring a brown leather strap and a classic appearance. Its warm strap colour pairs naturally with brown shoes, belts and neutral outfits.",
  },
  {
    id: 37,
    name: "Silver Seiko Watch",
    price: 110,
    category: "Watches",
    image: imgSilverSeikoWatch,
    description:
      "A silver Seiko watch with a classic metallic appearance. Its versatile silver finish makes it suitable for a range of everyday and smart outfits.",
  },
  {
    id: 38,
    name: "Black Leather Wallet",
    price: 35,
    category: "Accessories",
    image: imgBlackWallet,
    description:
      "A black leather wallet with a timeless, understated appearance. Its classic colour makes it a versatile everyday accessory.",
  },
  {
    id: 39,
    name: "Brown Leather Wallet",
    price: 38,
    category: "Accessories",
    image: imgBrownWallet,
    description:
      "A brown leather wallet with a warm, classic finish. A simple accessory that pairs naturally with brown leather shoes and belts.",
  },
  {
    id: 40,
    name: "Black Leather Belt",
    price: 30,
    category: "Accessories",
    image: imgBlackBelt,
    description:
      "A black leather belt with a versatile, classic appearance. An easy match for black shoes, dark trousers and formal outfits.",
  },
  {
    id: 41,
    name: "Brown Leather Belt",
    price: 30,
    category: "Accessories",
    image: imgBrownBelt,
    description:
      "A brown leather belt with a warm, timeless finish. It pairs especially well with brown footwear and beige or navy trousers.",
  },
  {
    id: 42,
    name: "Silver Cuban Chain",
    price: 45,
    category: "Accessories",
    image: imgSilverChain,
    description:
      "A silver Cuban-style chain featuring linked detailing and a distinctive metallic look. A simple statement accessory for casual outfits.",
  },
  {
    id: 43,
    name: "Black Chain Necklace",
    price: 40,
    category: "Accessories",
    image: imgBlackChain,
    description:
      "A black chain necklace with a dark, understated finish. Its simple design adds a subtle detail to casual and streetwear-inspired outfits.",
  },
  {
    id: 44,
    name: "Black Round Sunglasses",
    price: 28,
    category: "Accessories",
    image: imgBlackSunglasses,
    description:
      "Black round sunglasses with a classic circular frame shape. Their timeless design adds a distinctive finishing touch to casual outfits.",
  },
  {
    id: 45,
    name: "Brown Tortoise Sunglasses",
    price: 30,
    category: "Accessories",
    image: imgBrownSunglasses,
    description:
      "Brown tortoise sunglasses featuring a patterned frame appearance. Their warm tones offer a refined alternative to plain black frames.",
  },
];

export default products;
