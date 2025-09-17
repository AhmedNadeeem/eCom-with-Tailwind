import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    value: [
        {
    "_id": 20276373,
    "title": "Signature Denim Navy Blue",
    "description": "Men Denim Straight Fit Pant.",
    "price": 7500,
    "discount": 12,
    "sizes": ["S", "M", "L", "XL"],
    "stock": 50,
    "subCategory": "Jeans",
    "images": [
      "https://zellbury.com/cdn/shop/files/MD25STF001-_DRAK_BLUE.jpg?v=1742456916&width=990",
      "https://zellbury.com/cdn/shop/files/MD25STF001-_DRAK_BLUE__10.jpg?v=1742456916&width=990",
      "https://zellbury.com/cdn/shop/files/MD25STF001-_DRAK_BLUE__11.jpg?v=1742456916&width=990"
    ]
  },
  {
    "_id": 78566565,
    "title": "Signature Denim Gray",
    "description": "A comfort slim fit, expertly tailored & modified for stretch denim. Incredibly soft and smooth, our denim has an extra fine weave and is engineered with added stretch for mobility. These jeans are part of our most versatile family of fits and are a go-to for every occasion.",
    "price": 7500,
    "discount": 12,
    "sizes": ["S", "M", "L", "XL"],
    "stock": 50,
    "subCategory": "Jeans",
    "images": [
      "https://zellbury.com/cdn/shop/files/MD221009-BLACK-1.jpg?v=1711708440&width=990",
      "https://zellbury.com/cdn/shop/files/MD221009-BLACK-2_99e05682-3cbd-4601-8822-7c20c741b1b6.jpg?v=1711708440&width=990",
      "https://zellbury.com/cdn/shop/files/MD221009-BLACK-4_3ef674a3-a5be-4f41-9c12-9a8248831ca2.jpg?v=1711708439&width=990"
    ]
  },
  {
    "_id": 84676315,
    "title": "Signature Denim Blue",
    "description": "A comfort Regular fit, expertly tailored & modified for stretch denim. Incredibly soft and smooth, our denim has an extra fine weave and is engineered with added stretch for mobility. These jeans are part of our most versatile family of fits and are a go-to for every occasion.",
    "price": 7500,
    "discount": 15,
    "sizes": ["S", "M", "L", "XL"],
    "stock": 50,
    "subCategory": "Jeans",
    "images": [
      "https://zellbury.com/cdn/shop/files/MD221025-1.jpg?v=1711709092&width=990",
      "https://zellbury.com/cdn/shop/files/MD221025-2.jpg?v=1711709092&width=990",
      "https://zellbury.com/cdn/shop/files/MD221025-4.jpg?v=1711709092&width=990"
    ]
  },
  {
    "_id": 23099926,
    "title": "Signature Denim Black",
    "description": "A comfort Skinny fit, expertly tailored & modified for stretch denim. Incredibly soft and smooth, our denim has an extra fine weave and is engineered with added stretch for mobility. These jeans are part of our most versatile family of fits and are a go-to for every occasion.",
    "price": 7500,
    "discount": 15,
    "sizes": ["S", "M", "L", "XL"],
    "stock": 50,
    "subCategory": "Jeans",
    "images": [
      "https://zellbury.com/cdn/shop/files/MD221019-Navy-Blue-1.jpg?v=1711708826&width=990",
      "https://zellbury.com/cdn/shop/files/MD221019-Navy-Blue-2.jpg?v=1711708826&width=990",
      "https://zellbury.com/cdn/shop/files/MD221019-Navy-Blue-4_b2edb118-91c2-4ce4-b8ed-8c8bdc50cab9.jpg?v=1711708826&width=990"
    ]
  },
  {
    "_id": 26553806,
    "title": "Signature Denim Blue",
    "description": "A comfort slim fit, expertly tailored & modified for stretch denim. Incredibly soft and smooth, our denim has an extra fine weave and is engineered with added stretch for mobility. These jeans are part of our most versatile family of fits and are a go-to for every occasion.",
    "price": 8000,
    "discount": 15,
    "sizes": ["S", "M", "L", "XL"],
    "stock": 50,
    "subCategory": "Jeans",
    "images": [
      "https://zellbury.com/cdn/shop/files/MD221005-MIDBLUE-1_d3c93715-74b2-4d70-b834-8984b18f27a3.jpg?v=1711708188&width=990",
      "https://zellbury.com/cdn/shop/files/MD221005-MIDBLUE-2_4ce4428f-e6f3-44b2-82f0-615f756a2082.jpg?v=1711708189&width=990",
      "https://zellbury.com/cdn/shop/files/MD221005-MIDBLUE-5_f522005e-1b72-4727-b197-e6792ee97c12.jpg?v=1711708189&width=990"
    ]
  },
  {
    "_id": 10513597,
    "title": "Cargo Pant Khaki",
    "description": "Crafted from a blend of 98% cotton and 2% elastane, these men’s cargo pants offer a perfect balance of durability and stretch. Designed for comfort and flexibility, they provide ease of movement while maintaining a structured fit. Ideal for everyday wear, these pants combine practical style with breathable fabric for all-day comfort.",
    "price": 8000,
    "discount": 18,
    "sizes": ["S", "M", "L", "XL"],
    "stock": 50,
    "subCategory": "Trousers",
    "images": [
      "https://zellbury.com/cdn/shop/files/MPC25001-_KHAKI_12.jpg?v=1754990457&width=990",
      "https://zellbury.com/cdn/shop/files/MPC25001-_KHAKI_4.jpg?v=1754990457&width=990",
      "https://zellbury.com/cdn/shop/files/MPC25001-_KHAKI_14.jpg?v=1754913135&width=990"
    ]
  },
  {
    "_id": 3631310,
    "title": "Cargo Pant Gray",
    "description": "Crafted from a blend of 98% cotton and 2% elastane, these men’s cargo pants offer a perfect balance of durability and stretch. Designed for comfort and flexibility, they provide ease of movement while maintaining a structured fit. Ideal for everyday wear, these pants combine practical style with breathable fabric for all-day comfort.",
    "price": 8000,
    "discount": 18,
    "sizes": ["S", "M", "L", "XL"],
    "stock": 50,
    "subCategory": "Trousers",
    "images": [
      "https://zellbury.com/cdn/shop/files/MPC25001-GREY_12.jpg?v=1754990434&width=990",
      "https://zellbury.com/cdn/shop/files/MPC25001-GREY_3.jpg?v=1754990434&width=990",
      "https://zellbury.com/cdn/shop/files/MPC25001-GREY_11.jpg?v=1754990434&width=990"
    ]
  },
  {
    "_id": 6082501,
    "title": "Cargo Pant Black",
    "description": "Crafted from a blend of 98% cotton and 2% elastane, these men’s cargo pants offer a perfect balance of durability and stretch. Designed for comfort and flexibility, they provide ease of movement while maintaining a structured fit. Ideal for everyday wear, these pants combine practical style with breathable fabric for all-day comfort.",
    "price": 8000,
    "discount": 15,
    "sizes": ["S", "M", "L", "XL"],
    "stock": 50,
    "subCategory": "Trousers",
    "images": [
      "https://zellbury.com/cdn/shop/files/MPC25001-_BLACK_12.jpg?v=1754990474&width=990",
      "https://zellbury.com/cdn/shop/files/MPC25001-_BLACK_10.jpg?v=1754990474&width=990",
      "https://zellbury.com/cdn/shop/files/MPC25001-_BLACK_4.jpg?v=1754913133&width=990"
    ]
  },
  {
    "_id": 70534524,
    "title": "All Day Satin Pant Blue",
    "description": "These All Day Satin Pant - 5001 combine comfort and flexibility with a fabric blend of 86% cotton, 12% polyester, and 2% lycra. The power stretch material ensures excellent stretchability, providing ease of movement for everyday wear while maintaining a polished look. Ideal for casual settings, these pants offer durability and a comfortable fit throughout the day.",
    "price": 8000,
    "discount": 15,
    "sizes": ["S", "M", "L", "XL"],
    "stock": 50,
    "subCategory": "Trousers",
    "images": [
      "https://zellbury.com/cdn/shop/files/MCT25001_NAVY_2_68afdbee-864b-42a5-9f3d-b0eb9351c968.jpg?v=1754384543&width=990",
      "https://zellbury.com/cdn/shop/files/MCT25001_NAVY_8_c660d85d-80f3-479e-952d-82ebc49cb062.jpg?v=1754384543&width=990",
      "https://zellbury.com/cdn/shop/files/MCT25001_NAVY_5_84bbfc98-4ee9-49eb-8892-03ee9a23f0c0.jpg?v=1754384543&width=990"
    ]
  },
  {
    "_id": 37485992,
    "title": "All Day Satin Pant Gray",
    "description": "These All Day Satin Pant - 5001 combine comfort and flexibility with a fabric blend of 86% cotton, 12% polyester, and 2% lycra. The power stretch material ensures excellent stretchability, providing ease of movement for everyday wear while maintaining a polished look. Ideal for casual settings, these pants offer durability and a comfortable fit throughout the day.",
    "price": 8000,
    "discount": 15,
    "sizes": ["S", "M", "L", "XL"],
    "stock": 50,
    "subCategory": "Trousers",
    "images": [
      "https://zellbury.com/cdn/shop/files/MCT25001_LIGHT_GREY_4.jpg?v=1747379035&width=990",
      "https://zellbury.com/cdn/shop/files/MCT25001_LIGHT_GREY_3.jpg?v=1747379032&width=990",
      "https://zellbury.com/cdn/shop/files/MCT25001_LIGHT_GREY_1.jpg?v=1747379055&width=990"
    ]
  },
  {
    "_id": 51781672,
    "title": "Basic Denim Shorts",
    "description": "Upgrade your summer wardrobe with these Basic Denim Shorts. These loose-fitting shorts are made from 100% cotton for a comfortable and breathable fit. Perfect for any casual occasion, these shorts will become your go-to for the season. Don't miss out on this must-have wardrobe staple.",
    "price": 4000,
    "discount": 12,
    "sizes": ["S", "M", "L", "XL"],
    "stock": 50,
    "subCategory": "Shorts",
    "images": [
      "https://outfitters.com.pk/cdn/shop/files/F0114110623_3_-Recoveredcopy.jpg?v=1750241424",
      "https://outfitters.com.pk/cdn/shop/files/F0114110623_4_copy.jpg?v=1750241424",
      "https://outfitters.com.pk/cdn/shop/files/F0114110623_5_-Recoveredcopy2.jpg?v=1750241424",
      "https://outfitters.com.pk/cdn/shop/files/F0114110623_5_copy.jpg?v=1750241424"
    ]
  },
  {
    "_id": 71168857,
    "title": "Basic Terry Shorts Khaki",
    "description": "For those who prefer to keep it simple, these Basic Terry Shorts are just what you need. Made from a comfortable cotton polyester blend, these regular fit shorts are perfect for everyday wear. Say goodbye to complicated choices and hello to effortless style.",
    "price": 4000,
    "discount": 12,
    "sizes": ["S", "M", "L", "XL"],
    "stock": 50,
    "subCategory": "Shorts",
    "images": [
      "https://outfitters.com.pk/cdn/shop/files/F0103110128LOWER.jpg?v=1742195130",
      "https://outfitters.com.pk/cdn/shop/files/F0103110128LOWER_dec5ea78-804d-491f-9b50-961912606f64.jpg?v=1742195130",
      "https://outfitters.com.pk/cdn/shop/files/F0103110128LOWER..jpg?v=1742195130",
      "https://outfitters.com.pk/cdn/shop/files/F0103110128_7_copy2.jpg?v=1742195130"
    ]
  },
  {
    "_id": 21347953,
    "title": "Basic Denim Shorts Black",
    "description": "Get ready for summer with these Basic Denim Shorts! Made from high-quality cotton, they offer a comfortable and loose fit for all-day wear. Perfect for any casual occasion, these shorts are a must-have for your wardrobe. (Don't sweat the basics.",
    "price": 4000,
    "discount": 12,
    "sizes": ["S", "M", "L", "XL"],
    "stock": 50,
    "subCategory": "Shorts",
    "images": [
      "https://outfitters.com.pk/cdn/shop/files/F0113110903_98077ec4-cdc3-4214-947e-544d14f537b8.jpg?v=1742542892",
      "https://outfitters.com.pk/cdn/shop/files/F0113110903._ed296199-49cf-4d2d-8620-fb056809947a.jpg?v=1742542892",
      "https://outfitters.com.pk/cdn/shop/files/F0113110903_3_copy.jpg?v=1742542892"
    ]
  },
  {
    "_id": 25792573,
    "title": "3 Quarter Dri-Fit Shorts Gray",
    "description": "Smooth and light fabric that promotes rapid evaporation. Elastic waistband with adjustable drawstring.",
    "price": 4000,
    "discount": 15,
    "sizes": ["S", "M", "L", "XL"],
    "stock": 50,
    "subCategory": "Shorts",
    "images": [
      "https://expostore.pk/cdn/shop/files/01_95f08b59-fb6a-46ff-8647-bb9f6990d924_1800x1800.webp?v=1751524781",
      "https://expostore.pk/cdn/shop/files/02_6db8935d-d377-47d2-b6d7-d5d41dac939a_1800x1800.webp?v=1751524785",
      "https://expostore.pk/cdn/shop/files/03_8490f550-fc8a-4db7-945d-84afac8fe952_1800x1800.webp?v=1751524788"
    ]
  },
  {
    "_id": 70300720,
    "title": "Hybrid Shorts Gray",
    "description": "Smooth and light fabric that promotes rapid evaporation. Elastic waistband with adjustable drawstring.",
    "price": 4000,
    "discount": 15,
    "sizes": ["S", "M", "L", "XL"],
    "stock": 50,
    "subCategory": "Shorts",
    "images": [
      "https://expostore.pk/cdn/shop/files/01_b4733615-c230-46a0-9ab7-d26afc72e7c2_1800x1800.webp?v=1749498161",
      "https://expostore.pk/cdn/shop/files/02_0d76a4cf-b091-42cc-9a23-0e165a936806_1800x1800.webp?v=1749498162",
      "https://expostore.pk/cdn/shop/files/03_11eb3fc2-e0b4-4052-b082-1c60502cc28a_1800x1800.webp?v=1749498162"
    ]
  }
    ]
}

export const bottomSlice = createSlice({
    name: "bottom",
    initialState,
    reducers: {
        // Functions
    }
})

export const {} = bottomSlice.actions
export default bottomSlice.reducer