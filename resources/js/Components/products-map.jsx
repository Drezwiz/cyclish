import React from "react";
import Product from "./product";
import Product2 from "./product-2";
import ProductLike from "./Ads/ProductLike";

export default function ProductsMap({
  children,
  products,
  className,
  opt2,
  savedOpt,
  getSavedProducts,
}) {
  const productsWithAds = products.flatMap((product, index) => {
    if ((index + 1) % 5 === 0) {
      return [product, <ProductLike key={`ad-${index}`} />];
    }
    return [product];
  });

  return (
    <div
      className={`grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lmd:grid-cols-3 lg:grid-cols-4 gap-2 lg:gap-4 ${className}`}
    >
      {products.map((item, i) =>
        // item.id ? (
        opt2 ? (
          <Product2
            key={item.id}
            item={item}
            index={i}
            savedOpt={savedOpt}
            getSavedProducts={getSavedProducts}
          />
        ) : (
          <Product
            key={item.id}
            item={item}
            index={i}
            savedOpt={savedOpt}
            getSavedProducts={getSavedProducts}
          />
        )
        // ) : (
        //   <React.Fragment key={`ad-container-${i}`}>{item}</React.Fragment>
        // )
      )}
    </div>
  );
}
