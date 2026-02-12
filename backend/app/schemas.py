from pydantic import BaseModel, EmailStr, Field
from typing import Optional
from datetime import datetime
from uuid import UUID
from decimal import Decimal

# Auth Schemas
class UserRegister(BaseModel):
    name: str = Field(..., min_length=1, max_length=255)
    email: EmailStr
    password: str = Field(..., min_length=6)
    role: str = Field(..., pattern="^(buyer|seller)$")
    shop_name: Optional[str] = None
    shop_description: Optional[str] = None

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: dict

# User Schemas
class UserResponse(BaseModel):
    id: UUID
    name: str
    email: str
    role: str
    created_at: datetime
    
    class Config:
        from_attributes = True

# Seller Schemas
class SellerResponse(BaseModel):
    id: UUID
    user_id: UUID
    shop_name: str
    description: Optional[str]
    is_blocked: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

# Product Schemas
class ProductCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=255)
    description: Optional[str] = None
    price: Decimal = Field(..., gt=0)
    stock: int = Field(..., ge=0)
    category: str = Field(..., min_length=1, max_length=100)
    image_url: Optional[str] = None

class ProductUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=1, max_length=255)
    description: Optional[str] = None
    price: Optional[Decimal] = Field(None, gt=0)
    stock: Optional[int] = Field(None, ge=0)
    category: Optional[str] = Field(None, min_length=1, max_length=100)
    image_url: Optional[str] = None

class ProductResponse(BaseModel):
    id: UUID
    seller_id: UUID
    name: str
    description: Optional[str]
    price: Decimal
    stock: int
    category: str
    image_url: Optional[str]
    created_at: datetime
    seller: Optional[SellerResponse] = None
    
    class Config:
        from_attributes = True

# Order Schemas
class OrderItemCreate(BaseModel):
    product_id: UUID
    quantity: int = Field(..., gt=0)

class OrderCreate(BaseModel):
    items: list[OrderItemCreate]

class OrderItemResponse(BaseModel):
    id: UUID
    product_id: UUID
    quantity: int
    price: Decimal
    product: Optional[ProductResponse] = None
    
    class Config:
        from_attributes = True

class OrderResponse(BaseModel):
    id: UUID
    user_id: UUID
    total_price: Decimal
    status: str
    created_at: datetime
    order_items: list[OrderItemResponse] = []
    
    class Config:
        from_attributes = True
