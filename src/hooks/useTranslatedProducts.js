import { useTranslation } from "react-i18next";
import { products, categories } from "../data/products";

export const useTranslatedProducts = () => {
  const { t } = useTranslation();

  const translatedProducts = products.map((product) => ({
    ...product,
    name: t(`products.${product.nameKey}.name`),
    description: t(`products.${product.descriptionKey}.description`),
    categoryName: t(`categories.${product.category}`),
  }));

  const translatedCategories = categories.map((category) => ({
    ...category,
    name: t(`categories.${category.nameKey}`),
  }));

  return {
    products: translatedProducts,
    categories: translatedCategories,
  };
};
