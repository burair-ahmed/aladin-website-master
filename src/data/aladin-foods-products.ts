export type AladinFoodsCategory = "Meat" | "Vegetarian";

export type AladinFoodsProduct = {
  slug: string;
  name: string;
  category: AladinFoodsCategory;
  originalImage: string;
  image: string;
  processingStatus: "transparent-webp";
  originalDimensions: readonly [number, number];
  displayDimensions: readonly [number, number];
  officialUrl: string;
  alt: string;
};

const product = (
  slug: string,
  name: string,
  category: AladinFoodsCategory,
  displayDimensions: readonly [number, number],
): AladinFoodsProduct => ({
  slug,
  name,
  category,
  originalImage: `/assets/aladin-foods/products/${slug}.jpg`,
  image: `/assets/aladin-foods/products/derived/${slug}.webp`,
  processingStatus: "transparent-webp",
  originalDimensions: [1200, 1200],
  displayDimensions,
  officialUrl: `https://aladinfoods.co.uk/products/${slug === "chicken-karahi" ? "chicken-karahi-1" : slug}`,
  alt: `Official ALADIN’S By Tanveer Ahmed ${name} Tin Pack`,
});

export const aladinFoodsProducts: readonly AladinFoodsProduct[] = [
  product("chicken-haleem", "Chicken Haleem", "Meat", [608, 939]),
  product("chicken-karahi", "Chicken Karahi", "Meat", [614, 951]),
  product("karachi-chicken-nihari", "Karachi Chicken Nihari", "Meat", [587, 908]),
  product("karachi-mutton-nihari", "Karachi Mutton Nihari", "Meat", [614, 950]),
  product("mutton-haleem", "Mutton Haleem", "Meat", [608, 939]),
  product("aalu-baingan", "Aalu Baingan", "Vegetarian", [623, 965]),
  product("aalu-palak", "Aalu Palak", "Vegetarian", [627, 972]),
  product("desi-choley", "Desi Choley", "Vegetarian", [636, 988]),
  product("sarsoon-ka-saag", "Sarsoon Ka Saag", "Vegetarian", [622, 963]),
  product("tarka-daal", "Tarka Daal", "Vegetarian", [621, 963]),
  product("lahori-chana-masala", "Lahori Chana Masala", "Vegetarian", [619, 959]),
] as const;

export const heroProducts = [
  aladinFoodsProducts[0],
  aladinFoodsProducts[2],
  aladinFoodsProducts[9],
  aladinFoodsProducts[10],
] as const;

export const featuredProducts = [
  aladinFoodsProducts[2],
  aladinFoodsProducts[0],
  aladinFoodsProducts[9],
] as const;

export const homepageProducts = [
  aladinFoodsProducts[0],
  aladinFoodsProducts[2],
  aladinFoodsProducts[9],
] as const;

export const ALADIN_FOODS_SHOP_URL = "https://aladinfoods.co.uk/shop";
