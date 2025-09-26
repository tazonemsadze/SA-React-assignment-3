import Link from "next/link";
import Image from "next/image";
import styles from "./ProductCard.module.css";

function ProductCard({ products, setProducts, product, setDeletedProducts }) {
  const handleDeleteProduct = (id) => {
    setProducts(products.filter((prod) => prod.id !== id));
    setDeletedProducts((prev) => [...prev, product]);
  };

  return (
    <>
      <Link href="/">
        <div className={styles.product__card}>
          <div className={styles.card__wrapper}>
            <Image
              src={product.image}
              width={200}
              height={200}
              alt="des"
              className={styles.product__img}
            ></Image>

            <div className="product__info">
              <p className={styles.product__title}>{product.title}</p>
              <p>{product.price}</p>

              <div className={styles.product__btns}>
                <button>Add to cart</button>
                <button onClick={() => handleDeleteProduct(product.id)}>
                  Add to wishlist
                </button>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </>
  );
}

export default ProductCard;
