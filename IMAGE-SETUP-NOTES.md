# Local image setup

The product images are stored in `src/assets/products/`.

`data/products.js` imports each local image and then stores it in the product object's `image` field.

Example:

```js
import whiteTshirt from "../src/assets/products/plain-white-tshirt.avif";

const product = {
  name: "Plain White T-Shirt",
  image: whiteTshirt,
};
```

This is the local-image approach. An online image URL can also be used directly as a string, but local files are bundled with the app and do not depend on an external image URL at runtime.
