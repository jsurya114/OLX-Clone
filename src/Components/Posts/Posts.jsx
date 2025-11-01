import React, { useState, useContext, useEffect } from 'react';
import './Posts.css';
import { useNavigate } from "react-router-dom";
import Heart from "../../assets/Heart";
import { FirebaseContext } from '../../shared/FirebaseContext';
import { PostContext } from '../../shared/PostContext';
import { format } from "date-fns";
import { collection, getDocs } from 'firebase/firestore';

const Posts = () => {
  const { db } = useContext(FirebaseContext);
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const { setPostDetails } = useContext(PostContext);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const snapshot = await getDocs(collection(db, "products"));
        const allProducts = snapshot.docs.map((product) => {
          return {
            ...product.data(),
            id: product.id,
          };
        });
        setProducts(allProducts);
      } catch (error) {
        console.log("Error fetching Products: ", error);
      }
    };
    fetchProducts();
  }, [db]);

  const handleClick = (product) => {
    setPostDetails(product);
    navigate("/view");
  };

  return (
    <div className="postParentDiv">
      <div className="moreView">
        <div className="heading">
          <span>Quick Menu</span>
          <span>View More</span>
        </div>

        <div className="cards">
          {products.map((product) => (
            <div className="card" onClick={() => handleClick(product)} key={product.id}>
              <div className="favorite">
                <Heart />
              </div>

              <div className="image">
                <img src={product.imageUrl} alt={product.name} />
              </div>

              <div className="content">
                <p className="rate">&#x20B9; {product.price}</p>
                <p className="name">{product.name}</p>
                <h2 className="kilometer">{product.category}</h2>
              </div>

              <div className="date">
                <span>
                  {product.createdAt
                    ? format(new Date(product.createdAt.seconds * 1000), "dd/MM/yyyy")
                    : "Date not Available"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Posts;
