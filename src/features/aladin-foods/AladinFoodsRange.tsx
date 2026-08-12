"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import {
  aladinFoodsProducts,
  type AladinFoodsCategory,
} from "@/data/aladin-foods-products";
import styles from "./aladin-foods-range.module.css";

type Filter = "All" | AladinFoodsCategory;

const filters: readonly Filter[] = ["Meat", "Vegetarian", "All"];

export function AladinFoodsRange() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const reducedMotion = Boolean(useReducedMotion());
  const products =
    activeFilter === "All"
      ? aladinFoodsProducts
      : aladinFoodsProducts.filter((product) => product.category === activeFilter);

  return (
    <>
      <div className={styles.filters} role="group" aria-label="Filter Aladin Foods products">
        {filters.map((filter) => (
          <button
            className={styles.filter}
            type="button"
            aria-pressed={activeFilter === filter}
            onClick={() => setActiveFilter(filter)}
            key={filter}
          >
            {filter === "All" ? "View All" : filter}
          </button>
        ))}
      </div>
      <div className={styles.grid} aria-live="polite">
        {products.map((product, index) => (
          <motion.article
            className={styles.card}
            data-product-card
            key={product.slug}
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.48, delay: Math.min(index * 0.045, 0.22), ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.imageStage}>
              <Image
                src={product.image}
                alt={product.alt}
                width={product.displayDimensions[0]}
                height={product.displayDimensions[1]}
                sizes="(max-width: 620px) 88vw, (max-width: 1024px) 44vw, 25vw"
              />
            </div>
            <div className={styles.cardBody}>
              <span>{product.category}</span>
              <h3>{product.name}</h3>
              <a href={product.officialUrl} target="_blank" rel="noopener noreferrer">
                View on Official Shop
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </>
  );
}
