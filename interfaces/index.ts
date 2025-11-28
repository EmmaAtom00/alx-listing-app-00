import React from 'react';

// interfaces.ts - Keep your interfaces in this file
export interface User {
    id: string;
    username: string;
    email: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface Listing {
    id: string;
    title: string;
    description: string;
    price: number;
    location: string;
    ownerId: string;
    createdAt: Date;
    updatedAt: Date;
    isActive: boolean;
}

export interface Category {
    id: string;
    name: string;
    description?: string;
}

export interface Review {
    id: string;
    listingId: string;
    userId: string;
    rating: number;
    comment: string;
    createdAt: Date;
}

