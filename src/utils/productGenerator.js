import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "src/utils", "products.json");

function readProducts() {
  try {
    const data = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading products:", error);
    return []; // return empty array if file not found/corrupted
  }
}

function writeProducts(products) {
  try {
    fs.writeFileSync(filePath, JSON.stringify(products, null, 2));
    console.log("Products saved successfully!");
  } catch (error) {
    console.error("Error writing products:", error);
  }
}

function addProduct(title, description, price, discount, subCategory, images) {
  const products = readProducts();

  // Assign a new ID automatically if not provided
  const newProduct = {
        _id: Math.floor((Math.random() * 100000000) + 1),
        title,
        description,
        price,
        discount,
        sizes: ["6", "7", "8", "9", "10", "11"],
        stock: 50,
        subCategory,
        images
    }
  products.push(newProduct);
  writeProducts(products);
  return newProduct;
}

// Sneakers
addProduct(
    "Easy Fit Sneakers Grey",
    "Slip-on sneakers with a slide-in heel design for easy wear. A practical and versatile style made for everyday comfort.",
    12500,
    15,
    "Sneakers",
    [
        "https://www.ndure.com/cdn/shop/files/2_2228b677-a6ca-4070-99ba-ea2c87f98d53.jpg?v=1756874891&width=493",
        "https://www.ndure.com/cdn/shop/files/3_097e2c9c-c575-417c-b0b5-c816d5e44336.jpg?v=1756874891&width=493",
        "https://www.ndure.com/cdn/shop/files/1_aba8f0d6-10cd-4b2d-843b-a1175a1a56ce.jpg?v=1756874891&width=493",
    ]
)
addProduct(
    "Easy Fit Sneakers Black",
    "Black slip-on sneakers with a minimal design and contrast white sole. Easy to wear and made for effortless everyday style.",
    12500,
    15,
    "Sneakers",
    [
        "https://www.ndure.com/cdn/shop/files/2_21962382-112f-4114-9ac5-c14169056aa6.jpg?v=1756289087&width=493",
        "https://www.ndure.com/cdn/shop/files/4_8df7da5d-f82d-4211-8149-f92a68806dd3.jpg?v=1756289087&width=493",
        "https://www.ndure.com/cdn/shop/files/6_f55952de-4046-4c85-94ac-ada54dd1c622.jpg?v=1756289087&width=493"
    ]
)
addProduct(
    "Chunky Sneakers White",
    "White lace-up sneakers with contrast detailing at heel. A versatile style that pairs effortlessly with everyday looks.",
    15000,
    15,
    "Sneakers",
    [
        "https://www.ndure.com/cdn/shop/files/5_45fc8b56-1e0c-4c8a-bfaa-dbc1fa054ec7.jpg?v=1756877550&width=493",
        "https://www.ndure.com/cdn/shop/files/2_8432268a-bb96-4a77-b98e-ccad9c261b36.jpg?v=1756877550&width=493",
        "https://www.ndure.com/cdn/shop/files/3_a2b2013d-def4-4080-8c44-b7dccd572d2a.jpg?v=1756877550&width=493"
    ]
)
addProduct(
    "Chunky Sneakers Blue",
    "Navy lace-up sneakers with contrast detailing at the heel. A versatile style that pairs effortlessly with everyday looks.",
    15000,
    15,
    "Sneakers",
    [
        "https://www.ndure.com/cdn/shop/files/5_9da8e208-ad12-4e8d-b356-0d7e0c3d53c6.jpg?v=1756877636&width=493",
        "https://www.ndure.com/cdn/shop/files/2_da4059a3-6ee9-4861-afec-ee53bf6fdd61.jpg?v=1756877636&width=493",
        "https://www.ndure.com/cdn/shop/files/3_2adcaf7f-f5b1-459d-a575-d157b48a112b.jpg?v=1756877636&width=493"
    ]
)
addProduct(
    "Chunky Sneakers Black",
    "Black panel sneakers with a minimal silhouette and contrast back detail. Clean, comfortable and versatile for daily wear.",
    15000,
    15,
    "Sneakers",
    [
        "https://www.ndure.com/cdn/shop/files/2_6b4ab61b-77c6-42f1-8688-b0531fd78dfa.jpg?v=1756875032&width=493",
        "https://www.ndure.com/cdn/shop/files/3_6eb66a1d-ed31-43e3-9255-2e0d01a70b90.jpg?v=1756875032&width=493",
        "https://www.ndure.com/cdn/shop/files/1_90f58472-2000-430f-9820-2d79ef34a27c.jpg?v=1756875032&width=493",
    ]
)
// Formal Shoes
addProduct(
    "Dress Shoes Brown",
    "Textured slip-on dress shoes with a clean silhouette and metal buckle detail, perfect for formal occasions.",
    12000,
    15,
    "Formal Shoes",
    [
        "https://www.ndure.com/cdn/shop/files/2_66fd8f3d-86f2-4966-adec-7b58c0c67e55.jpg?v=1757326763&width=493",
        "https://www.ndure.com/cdn/shop/files/3_1b7bc544-347f-48e6-b970-abc3c198e832.jpg?v=1757326763&width=493",
        "https://www.ndure.com/cdn/shop/files/1_b7618ced-88a7-41f8-ac16-839bdfded294.jpg?v=1757326763&width=493",
    ]
)
addProduct(
    "Dress Shoes Black",
    "Textured slip-on dress shoes with a clean silhouette and metal buckle detail, perfect for formal occasions.",
    12000,
    15,
    "Formal Shoes",
    [
        "https://www.ndure.com/cdn/shop/files/2_bf96acc4-83d8-45c6-b489-f9e1b0d0a1a9.jpg?v=1757326798&width=493",
        "https://www.ndure.com/cdn/shop/files/3_9bd75cfc-74ac-4021-ba47-13a21afe838c.jpg?v=1757326798&width=493",
        "https://www.ndure.com/cdn/shop/files/1_28aa6d9e-1b9c-4a2d-a7e0-936a58ff8429.jpg?v=1757326798&width=493",
    ]
)
addProduct(
    "Dress Shoes with Laces Brown",
    "Men’s cap-toe Oxford dress shoes feature clean lace-up lines and a polished finish. A slim profile and neat stitching create a sharp, refined look for formal and smart-casual outfits.",
    16000,
    20,
    "Formal Shoes",
    [
        "https://www.ndure.com/cdn/shop/files/2_1ef59f02-5fa8-4644-932e-c049d97eba10.jpg?v=1757485394&width=493",
        "https://www.ndure.com/cdn/shop/files/3_b006aea8-2178-43f5-958b-398c65789ce2.jpg?v=1757485394&width=493",
        "https://www.ndure.com/cdn/shop/files/1_913ebacb-35b0-42a6-ab6d-137cc3c369fb.jpg?v=1757485394&width=493",
    ]
)
addProduct(
    "Dress Shoes with Laces Black",
    "Men’s cap-toe Oxford dress shoes feature clean lace-up lines and a polished finish. A slim profile and neat stitching create a sharp, refined look for formal and smart-casual outfits.",
    16000,
    20,
    "Formal Shoes",
    [
        "https://www.ndure.com/cdn/shop/files/2_a098a69e-46d5-4cbe-85de-027ff9222462.jpg?v=1757485487&width=493",
        "https://www.ndure.com/cdn/shop/files/3_cd3beedc-249e-4d54-8809-f363dea1740d.jpg?v=1757485487&width=493",
        "https://www.ndure.com/cdn/shop/files/1_2f5c8de4-5169-436d-80e3-9ea9ca4ad237.jpg?v=1757485487&width=493",
    ]
)
addProduct(
    "Derby Shoes Black",
    "Men’s classic Derby shoes featuring a polished finish and contrasting heel. A refined lace-up that elevates formal and smart-casual outfits.",
    16500,
    20,
    "Formal Shoes",
    [
        "https://www.ndure.com/cdn/shop/files/4_2feb4169-4edf-4ed0-aa54-04c01b551cfd.jpg?v=1756281278&width=493",
        "https://www.ndure.com/cdn/shop/files/1_2b28e687-4a28-42eb-adac-397d18eea85c.jpg?v=1756281278&width=493",
        "https://www.ndure.com/cdn/shop/files/5_f3dcc1a6-0a11-4320-838a-eed9b1765353.jpg?v=1756281278&width=493",
    ]
)
// Boots
addProduct(
    "Nordic Boots Brown",
    "Stride confidently in the Men’s Nordic Boots – where winter style meets rugged elegance.",
    20000,
    20,
    "Boots",
    [
        "https://www.ndure.com/cdn/shop/files/1_1c24c95a-97c4-4aeb-ad35-fe2adeb93f00.jpg?v=1752840524&width=493",
        "https://www.ndure.com/cdn/shop/files/2_5ab1977b-3b7f-4342-8b2d-12a518188245.jpg?v=1752840524&width=493",
        "https://www.ndure.com/cdn/shop/files/3_427ed132-48f5-4ec0-ab80-3e24a10a904c.jpg?v=1752840525&width=493",
    ]
)
addProduct(
    "Nordic Boots Cholcate",
    "Stride confidently in the Men’s Nordic Boots – where winter style meets rugged elegance.",
    20000,
    20,
    "Boots",
    [
        "https://www.ndure.com/cdn/shop/files/1_047d3f77-1c5a-40f2-9b45-7f9c58495f1f.jpg?v=1752840526&width=493",
        "https://www.ndure.com/cdn/shop/files/2_a9bd99c3-b6e3-44f0-ab18-a833b52744a9.jpg?v=1752840526&width=493",
        "https://www.ndure.com/cdn/shop/files/3_3c266307-e7a7-4f53-be43-ece9a775e187.jpg?v=1752840526&width=493",
    ]
)
addProduct(
    "Ankle Boots Black",
    "Find your perfect balance of style and ease with these loafers! Made with good quality Man Made Leather material that ensures durability.",
    18000,
    20,
    "Boots",
    [
        "https://www.ndure.com/cdn/shop/files/1_17ca3ea4-0370-44a0-86c4-d1f60a57a9ed.jpg?v=1752864783&width=493",
        "https://www.ndure.com/cdn/shop/files/2_586e092a-ba78-4531-bd7c-3aaba4e24569.jpg?v=1752864783&width=493",
        "https://www.ndure.com/cdn/shop/files/3_d3fbbfc5-4944-4f6d-b6eb-d55907e18754.jpg?v=1752864783&width=493",
    ]
)
addProduct(
    "Moccasin Boots Black",
    "The perfect winter companion for your little explorer! Made from premium synthetic PU leathers which provides lasting durability and flexibility.",
    15000,
    20,
    "Boots",
    [
        "https://www.ndure.com/cdn/shop/files/1_3c80e7ae-460b-41e1-8f12-3be2f25bcf51.jpg?v=1730283660&width=493",
        "https://www.ndure.com/cdn/shop/files/2_94a57ab7-370b-43ad-95cf-b0f9ac32e913.jpg?v=1730283659&width=493",
        "https://www.ndure.com/cdn/shop/files/3_4fb47cec-c334-410c-a882-4c35f00d90f8.jpg?v=1730283659&width=493",
    ]
)

// Jackets
// addProduct(
//     "",
//     ".",
//     7500,
//     12,
//     "Jackets",
//     [
//         "",
//     ]
// )
// addProduct(
//     "",
//     ".",
//     7500,
//     12,
//     "Jackets",
//     [
//         "",
//     ]
// )
// addProduct(
//     "",
//     ".",
//     7500,
//     12,
//     "Jackets",
//     [
//         "",
//     ]
// )
// addProduct(
//     "",
//     ".",
//     7500,
//     12,
//     "Jackets",
//     [
//         "",
//     ]
// )
// addProduct(
//     "",
//     ".",
//     7500,
//     12,
//     "Jackets",
//     [
//         "",
//     ]
// )
// Coats & Blazers
// addProduct(
//     "",
//     ".",
//     7500,
//     12,
//     "Coats / Blazers",
//     [
//         "",
//     ]
// )
// addProduct(
//     "",
//     ".",
//     7500,
//     12,
//     "Coats / Blazers",
//     [
//         "",
//     ]
// )
// addProduct(
//     "",
//     ".",
//     7500,
//     12,
//     "Coats / Blazers",
//     [
//         "",
//     ]
// )
// addProduct(
//     "",
//     ".",
//     7500,
//     12,
//     "Coats / Blazers",
//     [
//         "",
//     ]
// )
// addProduct(
//     "",
//     ".",
//     7500,
//     12,
//     "Coats / Blazers",
//     [
//         "",
//     ]
// )
// addProduct(
//     "",
//     ".",
//     7500,
//     12,
//     "Coats / Blazers",
//     [
//         "",
//     ]
// )
// Scents
// addProduct(
//     "",
//     ".",
//     7500,
//     12,
//     "Scents",
//     [
//         "",
//     ]
// )
// Belts
// addProduct(
//     "",
//     ".",
//     7500,
//     12,
//     "Belts",
//     [
//         "",
//     ]
// )
// Watches
// addProduct(
//     "",
//     ".",
//     7500,
//     12,
//     "Watches",
//     [
//         "",
//     ]
// )
// Sunglasses
// addProduct(
//     "",
//     ".",
//     7500,
//     12,
//     "Sunglasses",
//     [
//         "",
//     ]
// )





// const productStructure = {
//             title: "Navy Blue Popper Shacket",
//             description: "This navy blue premium textured jersey overshirt is perfect for nailing a cool on-the-go look, featuring a popper fastening, a classic collar and chest pockets.",
//             price: 15000,
//             discount: 15,
//             subCategory: "Shirts",
//             images: [
//                 "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/993499s.jpg?im=Resize,width=750",
//                 "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/993499s2.jpg?im=Resize,width=750",
//                 "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/993499s3.jpg?im=Resize,width=750"
//             ]
// }



// const productGenerator = (title, description, price, discount, subCategory, images)=>{
//     const finalProduct = {
//         _id: Math.floor((Math.random() * 100000000) + 1),
//         title,
//         description,
//         price,
//         discount,
//         sizes: ["S", "M", "L", "XL"],
//         stock: 50,
//         subCategory,
//         images
//     }
//     console.log(finalProduct)
// }

// productGenerator(productStructure)