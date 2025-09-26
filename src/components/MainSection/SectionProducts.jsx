"use client";
import styles from "./SectionProducts.module.css";
import { useState, useEffect } from "react";
import ProductCard from "../ProductCard/ProductCard";

function SectionProducts() {
  const [products, setProducts] = useState([]);
  const [deletedProducts, setDeletedProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <section>
      <div className={styles.section__header}>
        <h3 className={styles.section__title}>Products</h3>

        <div className={styles.products__info}>
          <div className={styles.products__count}>
            <p>Showing 1-10 of 20 results</p>
          </div>

          <div className={styles.products__filter}>
            <p>
              <span>Logo</span> Filter
            </p>

            <p>
              Sort by <span>logo</span>
            </p>
          </div>
        </div>
      </div>

      <ul className={styles.products__list}>
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard
              products={products}
              setProducts={setProducts}
              product={product}
              key={products.id}
              setDeletedProducts={setDeletedProducts}
            />
          </li>
        ))}
      </ul>

      <section>
        <h3>Wishlist Items</h3>
        {deletedProducts.length === 0 ? (
          <p>No items in wishlist.</p>
        ) : (
          <ul className={styles.products__list}>
            {deletedProducts.map((product) => (
              <li key={product.id}>
                <ProductCard products={deletedProducts} product={product} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </section>
  );
}

export default SectionProducts;
