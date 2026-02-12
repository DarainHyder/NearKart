from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from uuid import UUID
from ..database import get_db
from ..models import User, Order, Seller
from ..schemas import UserResponse, OrderResponse, SellerResponse
from ..auth import require_role

router = APIRouter(prefix="/admin", tags=["Admin"])

@router.get("/users", response_model=list[UserResponse])
def get_all_users(
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=100),
    current_user: User = Depends(require_role(["admin"])),
    db: Session = Depends(get_db)
):
    """Get all users (admin only)"""
    users = db.query(User).offset(skip).limit(limit).all()
    return users

@router.get("/orders", response_model=list[OrderResponse])
def get_all_orders(
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=100),
    current_user: User = Depends(require_role(["admin"])),
    db: Session = Depends(get_db)
):
    """Get all orders (admin only)"""
    orders = db.query(Order).offset(skip).limit(limit).all()
    return orders

@router.get("/sellers", response_model=list[SellerResponse])
def get_all_sellers(
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=100),
    current_user: User = Depends(require_role(["admin"])),
    db: Session = Depends(get_db)
):
    """Get all sellers (admin only)"""
    sellers = db.query(Seller).offset(skip).limit(limit).all()
    return sellers

@router.put("/sellers/{seller_id}/block", response_model=SellerResponse)
def toggle_seller_block(
    seller_id: UUID,
    block: bool,
    current_user: User = Depends(require_role(["admin"])),
    db: Session = Depends(get_db)
):
    """Block or unblock a seller (admin only)"""
    seller = db.query(Seller).filter(Seller.id == seller_id).first()
    if not seller:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Seller not found"
        )
    
    seller.is_blocked = block
    db.commit()
    db.refresh(seller)
    
    return seller
