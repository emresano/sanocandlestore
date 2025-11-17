export declare function getCartItems(userId: number): Promise<{
    id: number;
    quantity: number;
    product: {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        slug: string;
        nameTr: string;
        nameEn: string;
        descriptionTr: string;
        descriptionEn: string;
        imageUrl: string;
        collectionId: number;
        compositionTr: string;
        compositionEn: string;
        storyTr: string;
        storyEn: string;
        price: number;
        stock: number;
        featured: number;
    };
}[]>;
export declare function addToCart(userId: number, productId: number, quantity: number): Promise<number>;
export declare function updateCartItem(id: number, quantity: number): Promise<void>;
export declare function removeCartItem(id: number): Promise<void>;
export declare function clearCart(userId: number): Promise<void>;
