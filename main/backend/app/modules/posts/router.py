from fastapi import APIRouter, status, Depends, HTTPException, Query
from modules.posts.schemas import post_response, post_create, post_update
from schemas import Post, user
from modules.auth.session import get_current_user
from databases import get_db
from sqlalchemy.orm import Session, joinedload
from sqlalchemy import select

router = APIRouter(prefix="/posts", tags=["posts"])

@router.post("", response_model=post_response, status_code=201)
def create_post(payload: post_create, current_user: user = Depends(get_current_user), db: Session = Depends(get_db)):
    # pass
    post = Post(content=payload.content.strip(), author_id=current_user.id)
    db.add(post)
    db.commit()
    db.refresh(post, attribute_names=["author"])
    return post

@router.get("", response_model=list[post_response])
def list_posts(db: Session = Depends(get_db), limit: int = Query(50, ge=1, le=100), offset: int = Query(0, ge=0)):
    # pass
    return(db.execute(select(Post).options(joinedload(Post.author)).order_by(Post.created_at.desc()).offset(offset).limit(limit)).scalars().all())

@router.get("/user/{username}", response_model=list[post_response])
def list_own_posts(username: str, db: Session = Depends(get_db) ,limit: int = Query(50, ge=1, le=100),  offset: int = Query(0, ge=0)):
    # pass
    author = db.execute(select(user).where(user.username == username)).scalar_one_or_none()
    if author is None:
        raise HTTPException(status_code=404, detail="User no found")

    return(db.execute(select(Post).where(Post.author_id == author.id).options(joinedload(Post.author)).order_by(Post.created_at.desc()).offset(offset).limit(limit)).scalars().all())

@router.delete("/{post_id}", status_code=204)
def delete_posts(post_id: int, current_user: user = Depends(get_current_user), db: Session = Depends(get_db)):
    # pass
    post = db.get(Post, post_id)
    if post is None:
        raise HTTPException(status_code=404, detail="Post no found")
    if post.author_id != current_user.id:
        raise HTTPException(status_code=403, detail="Error")
    db.delete(post)
    db.commit()

@router.patch("/{post_id}", response_model=post_response)
def edit_post(payload: post_update, post_id: int,  current_user: user = Depends(get_current_user), db: Session = Depends(get_db)):
    # pass
    # if i own the post i could change it

    post = db.get(Post, post_id)
    if post is None:
        raise HTTPException(status_code=404, detail="Post no found")

    if post.author_id != current_user.id:
        raise HTTPException(status_code=403, detail="You can't edit this post (isn't your's)")

    post.content = payload.content.strip()
    db.commit()
    db.refresh(post, attribute_names=["author", "edited_at"])
    return post


