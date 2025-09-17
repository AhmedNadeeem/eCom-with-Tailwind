import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    value: [
         {
    "_id": "47632656",
    "title": "White Regular Fit Essential Crew Neck Cotton T-Shirt",
    "description": "Our essential white t-shirt is the perfect easy-to-wear staple for your wardrobe. Made from pure cotton, it features a classic crew neck and short sleeves.",
    "price": 5000,
    "discount": 10,
    "subCategory": "T-Shirt",
    "sizes": ["S", "M", "L", "XL"],
    "stock": 50,
    "images": [
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/369510s2.jpg?im=Resize,width=750",
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/369510s3.jpg?im=Resize,width=750",
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/369510s4.jpg?im=Resize,width=750"
    ]
  },
  {
    "_id": "77198996",
    "title": "Black Regular Fit Essential Crew Neck Cotton T-Shirt",
    "description": "Our essential black t-shirt is the perfect easy-to-wear staple for your wardrobe. Made from pure cotton, it features a classic crew neck and short sleeves.",
    "price": 5000,
    "discount": 10,
    "subCategory": "T-Shirt",
    "sizes": ["S", "M", "L", "XL"],
    "stock": 50,
    "images": [
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/124922s.jpg?im=Resize,width=750",
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/124922s2.jpg?im=Resize,width=750",
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/124922s3.jpg?im=Resize,width=750"
    ]
  },
  {
    "_id": "47162895",
    "title": "White Japan Relaxed Fit Graphic Print Heavy Weight T-Shirt",
    "description": "This streetwear-inspired T-Shirt is crafted from a heavyweight cotton construction for a premium feel, featuring a relaxed fit and a graphic chest print, finished with a ribbed crewneck collar.",
    "price": 5000,
    "discount": 10,
    "subCategory": "T-Shirt",
    "sizes": ["S", "M", "L", "XL"],
    "stock": 50,
    "images": [
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/AU5677s2.jpg?im=Resize,width=750",
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/AU5677s.jpg?im=Resize,width=750",
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/AU5677s4.jpg?im=Resize,width=750"
    ]
  },
  {
    "_id": "90207188",
    "title": "Pink Regular Fit Graphic Print T-Shirts",
    "description": "Stock up on summer essentials with our mens' pink T-Shirts. This tee is presented in a pink colour palette and is coated with trendy block print designs in summer themes. Crafted from pure cotton, this make a great addition to your holiday wardrobe.",
    "price": 5000,
    "discount": 10,
    "subCategory": "T-Shirt",
    "sizes": ["S", "M", "L", "XL"],
    "stock": 50,
    "images": [
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/H51482s4.jpg?im=Resize,width=750",
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/H51482s5.jpg?im=Resize,width=750",
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/H51482s9.jpg?im=Resize,width=750"
    ]
  },
  {
    "_id": "72449853",
    "title": "Blue / Neutral / Green Regular Fit Colour Blocking T-Shirts 3 Pack",
    "description": "Discover ultimate value and versatility with our multipack of three jersey t-shirts in blue, neutral, and green. Each features a modern colour block design, crafted from soft, easy-to-wear jersey for exceptional comfort. Perfect for building a foundation of effortless everyday style.",
    "price": 15000,
    "discount": 15,
    "subCategory": "T-Shirt",
    "sizes": ["S", "M", "L", "XL"],
    "stock": 50,
    "images": [
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/F28763s.jpg?im=Resize,width=750",
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/F28763s2.jpg?im=Resize,width=750",
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/F28763s3.jpg?im=Resize,width=750",
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/F28763s4.jpg?im=Resize,width=750"
    ]
  },
  {
    "_id": 65452858,
    "title": "Navy Blue Popper Shacket",
    "description": "This navy blue premium textured jersey overshirt is perfect for nailing a cool on-the-go look, featuring a popper fastening, a classic collar and chest pockets.",
    "price": 7500,
    "discount": 12,
    "sizes": ["S", "M", "L", "XL"],
    "stock": 50,
    "subCategory": "Shirts",
    "images": [
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/993499s.jpg?im=Resize,width=750",
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/993499s2.jpg?im=Resize,width=750",
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/993499s3.jpg?im=Resize,width=750"
    ]
  },
  {
    "_id": 63750490,
    "title": "Blue Standard Collar Cotton Linen Blend Short Sleeve Shirt",
    "description": "Be destination ready with our men's linen blend short sleeve shirt. Lightweight and perfect for the summer months, this piece is complete with button fastening, a chest pocket and collar.",
    "price": 7500,
    "discount": 10,
    "sizes": ["S", "M", "L", "XL"],
    "stock": 50,
    "subCategory": "Shirts",
    "images": [
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/AA1163s.jpg?im=Resize,width=750",
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/AA1163s2.jpg?im=Resize,width=750",
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/AA1163s3.jpg?im=Resize,width=750"
    ]
  },
  {
    "_id": 69781908,
    "title": "Blue Signature Long Sleeve Check Shirt",
    "description": "Since the 1960s, Nova Fides has been based in the Prato textile district, creating fine weaves and premium fabrics for Men's clothing.",
    "price": 8500,
    "discount": 12,
    "sizes": ["S", "M", "L", "XL"],
    "stock": 50,
    "subCategory": "Shirts",
    "images": [
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/F25536s.jpg?im=Resize,width=750",
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/F25536s2.jpg?im=Resize,width=750",
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/F25536s3.jpg?im=Resize,width=750"
    ]
  },
  {
    "_id": 27613632,
    "title": "Neutral Brown/Navy Gingham Check Regular Fit Easy Iron Button Down Oxford Shirt",
    "description": "This timeless long sleeve shirt is available in two different Gingham shades, made from an easy-to-iron cotton-blend fabric with a regular fit, a button-up fastening, a button-down collar and a single chest pocket.",
    "price": 7500,
    "discount": 15,
    "sizes": ["S", "M", "L", "XL"],
    "stock": 50,
    "subCategory": "Shirts",
    "images": [
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/AN8946s.jpg?im=Resize,width=750",
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/AN8946s2.jpg?im=Resize,width=750",
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/AN8946s3.jpg?im=Resize,width=750"
    ]
  },
  {
    "_id": 50079256,
    "title": "Stone Natural Regular Fit Long Sleeve Oxford Shirt",
    "description": "Machine washable. Main 100% Organic cotton. Trim 100% Cotton.",
    "price": 8000,
    "discount": 12,
    "sizes": ["S", "M", "L", "XL"],
    "stock": 50,
    "subCategory": "Shirts",
    "images": [
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/F29975s.jpg?im=Resize,width=750",
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/F29975s2.jpg?im=Resize,width=750",
      "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/F29975s3.jpg?im=Resize,width=750"
    ]
  },
  {
    "_id": 93423471,
    "title": "Blue Pullover Hoodie",
    "description": "Pullover Hoodie in fleece fabrication, featuring hood with drawcord and front kangaroo pocket.",
    "price": 15000,
    "discount": 15,
    "sizes": ["S", "M", "L", "XL"],
    "stock": 50,
    "subCategory": "Hoodies & Sweatshirts",
    "images": [
      "https://beoneshopone.com/cdn/shop/files/MOH0185-NVY4.jpg?v=1732275667&width=1080",
      "https://beoneshopone.com/cdn/shop/files/MOH0185-NVY1_4a0c72bc-deb7-49bb-ae65-b71fa3684e53.jpg?v=1732275667&width=1080",
      "https://beoneshopone.com/cdn/shop/files/MOH0185-NVY2_8e03319a-23a9-4da0-bcee-c2073407636c.jpg?v=1732275667&width=1080"
    ]
  },
  {
    "_id": 8534075,
    "title": "Yellow Pullover Hoodie",
    "description": "Pullover Hoodie in fleece fabrication, featuring hood with drawcord and front kangaroo pocket.",
    "price": 15000,
    "discount": 15,
    "sizes": ["S", "M", "L", "XL"],
    "stock": 50,
    "subCategory": "Hoodies & Sweatshirts",
    "images": [
      "https://beoneshopone.com/cdn/shop/files/MOH0185-MYR3.jpg?v=1732275648&width=1080",
      "https://beoneshopone.com/cdn/shop/files/MOH0185-MYR1_5c70e96e-b3b7-40cd-88b8-6f59ecd8e26a.jpg?v=1732275648&width=1080",
      "https://beoneshopone.com/cdn/shop/files/MOH0185-MYR2_dd2b1745-436d-4ed4-88b3-ea70206a9a26.jpg?v=1732275648&width=1800"
    ]
  },
  {
    "_id": 66336684,
    "title": "Brown Zipper Hoodie",
    "description": "Zipper Hoodie.",
    "price": 12500,
    "discount": 15,
    "sizes": ["S", "M", "L", "XL"],
    "stock": 50,
    "subCategory": "Hoodies & Sweatshirts",
    "images": [
      "https://beoneshopone.com/cdn/shop/files/MOH0183-BRN1.jpg?v=1732275529&width=1800",
      "https://beoneshopone.com/cdn/shop/files/MOH0183-BRN4.jpg?v=1732275529&width=1800",
      "https://beoneshopone.com/cdn/shop/files/MOH0183-BRN2.jpg?v=1732275529&width=1800"
    ]
  },
  {
    "_id": 5494842,
    "title": "Red & Black Contrasting Sweatshirt",
    "description": "Fleece sweatshirt, featuring crew neck, contrasting chest panel in quilted fabrication and ribbed hem.",
    "price": 15000,
    "discount": 15,
    "sizes": ["S", "M", "L", "XL"],
    "stock": 50,
    "subCategory": "Hoodies & Sweatshirts",
    "images": [
      "https://beoneshopone.com/cdn/shop/files/MOT0117-BKR4.jpg?v=1732275717&width=1080",
      "https://beoneshopone.com/cdn/shop/files/MOT0117-BKR1.jpg?v=1732275717&width=1800",
      "https://beoneshopone.com/cdn/shop/files/MOT0117-BKR2.jpg?v=1732275717&width=1800"
    ]
  },
  {
    "_id": 96497266,
    "title": "Brown Lyrical Sweatshirt",
    "description": "Fleece sweatshirt, featuring crew neck, ribbed hem with print in front and back.",
    "price": 15000,
    "discount": 15,
    "sizes": ["S", "M", "L", "XL"],
    "stock": 50,
    "subCategory": "Hoodies & Sweatshirts",
    "images": [
      "https://beoneshopone.com/cdn/shop/files/mot01225.jpg?v=1728452641&width=1800",
      "https://beoneshopone.com/cdn/shop/files/mot01224.jpg?v=1728452641&width=1800",
      "https://beoneshopone.com/cdn/shop/files/mot01226copy.jpg?v=1728452641&width=1800"
    ]
  },
  {
    "_id": 32665821,
    "title": "Mock Neck Sweat Shirt Black",
    "description": "Crafted with high-quality fleece fabric, our men's sweat shirts from the Winter Collection are perfect for staying warm and comfortable during the colder months. The Fleece fabric offers superior insulation and softness, making it an ideal choice for a cozy and stylish sweat shirt.",
    "price": 13500,
    "discount": 15,
    "sizes": ["S", "M", "L", "XL"],
    "stock": 50,
    "subCategory": "Hoodies & Sweatshirts",
    "images": [
      "https://zellbury.com/cdn/shop/files/MBMN25001-BLACK-1.jpg?v=1734597791&width=990",
      "https://zellbury.com/cdn/shop/files/MBMN25001-NAVY-1.jpg?v=1734597791&width=990"
    ]
  }
    ]
}

export const topSlice = createSlice({
    name: "top",
    initialState,
    reducers: {
        // Functions
    }
})

export const {} = topSlice.actions
export default topSlice.reducer