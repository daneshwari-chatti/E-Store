import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { FaTrash } from 'react-icons/fa';
import {
  Row,
  Col,
  Card,
  ListGroup,
  Image,
  Button,
} from 'react-bootstrap';
import { FaIndianRupeeSign } from 'react-icons/fa6';

import Message from '../components/Message';
import Meta from '../components/Meta';
import { addToCart } from '../slices/cartSlice';
import { removeFromWishlist } from '../slices/wishlistSlice'; // 🔑 Make sure you have wishlistSlice
import { addCurrency } from '../utils/addCurrency';

const WishlistPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { wishlistItems } = useSelector((state) => state.wishlist);

  // add to cart and remove from wishlist (since it's moved)
  const addToCartHandler = async (product) => {
    dispatch(addToCart({ ...product, qty: 1 }));
    dispatch(removeFromWishlist(product._id));
    navigate('/cart');
  };

  const removeFromWishlistHandler = async (id) => {
    dispatch(removeFromWishlist(id));
  };

  return (
    <>
      <Meta title={'My Wishlist'} />
      <h1>My Wishlist</h1>
      <Row>
        <Col md={8}>
          {wishlistItems.length === 0 && (
            <Message>
              Your wishlist is empty 👉 <Link to='/'>Go Back</Link>
            </Message>
          )}
          <ListGroup variant="flush">
            {wishlistItems.map((item) => (
              <ListGroup.Item className="my-3" key={item._id}>
                <Row>
                  <Col md={2}>
                    <Image src={item.image} alt={item.name} fluid rounded />
                  </Col>
                  <Col md={4}>
                    <Link
                      to={`/product/${item._id}`}
                      className="product-title text-dark"
                      style={{ textDecoration: 'none' }}
                    >
                      {item.name}
                    </Link>
                  </Col>
                  <Col md={2}>{addCurrency(item.price)}</Col>
                  <Col md={2}>
                    <Button
                      type="button"
                      variant="warning"
                      onClick={() => addToCartHandler(item)}
                    >
                      Add to Cart
                    </Button>
                  </Col>
                  <Col md={2}>
                    <Button
                      type="button"
                      variant="light"
                      onClick={() => removeFromWishlistHandler(item._id)}
                    >
                      <FaTrash style={{ color: 'red' }} />
                    </Button>
                  </Col>
                </Row>
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Col>

        <Col md={4}>
          {wishlistItems.length > 0 && (
            <Card>
              <ListGroup variant="flush">
                <ListGroup.Item>
                  <h2>
                    Wishlist ({wishlistItems.length}) items
                  </h2>
                </ListGroup.Item>
              </ListGroup>
            </Card>
          )}
        </Col>
      </Row>
    </>
  );
};

export default WishlistPage;
