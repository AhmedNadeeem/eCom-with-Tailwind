import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    value: [
        {
            name: "Tops",
            subCategories: [
                "T-Shirt",
                "Shirts",
                "Hoodies & Sweatshirts"
            ],
            coverUrl: "https://www.beyours.in/cdn/shop/files/knitshirt-desktop-banner.jpg?v=1692259606&width=1500",
        },
        {
            name: "Bottoms",
            subCategories: [
                "Jeans",
                "Trousers",
                "Shorts"
            ],
            coverUrl: "https://columbia.scene7.com/is/image/ColumbiaSportswear2/pra_fw25_d1-1_m_denim_catbanner_XL?$aem_pjpeg$",
        },
        {
            name: "Outerwear",
            subCategories: [
                "Jackets",
                "Coats / Blazers",
            ],
            coverUrl: "https://blackberrys.com/cdn/shop/files/LB-MAINBANNER.jpg?v=1742972543&width=2400",
        },
        {
            name: "Footwear",
            subCategories: [
                "Sneakers",
                "Formal Shoes",
                "Boots"
            ],
            coverUrl: "https://dalgado.de/media/image/39/2d/4a/Meet-Our-Grey-Norberto-Sneaker-Banner.jpg",
        },
        {
            name: "Accessories",
            subCategories: [
                "Scents",
                "Belts",
                "Watches",
                "Sunglasses",
            ],
            coverUrl: "image uhttps://www.piquadro.com/cdn/shop/collections/collection_belts_desktop.jpg?v=1711464305rl",
        },
    ]
}

export const categorySlice = createSlice({
    name: "category",
    initialState,
    reducers: {
    }
})

export const {} = categorySlice.actions
export default categorySlice.reducer

/*
Category Structure:
    [
        {
            mainCategory: "Men",
            subCategory: "Shirts"
            cover: "link to pic vertical",
        }, 
        {
            mainCategory: "Men",
            subCategory: "Short"
            cover: "link to pic vertical",
        }, 
        {
            mainCategory: "Men",
            subCategory: "Jackets"
            cover: "link to pic vertical",
        }, 
        {
            mainCategory: "Men",
            subCategory: "Jeans"
            cover: "link to pic vertical",
        }, 
        
    ]
*/