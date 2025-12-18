import axios from 'axios';

const URL = 'http://localhost:8080';

const getProducts = async() => {
    const response = await axios.get(`${URL}/products`);
    return response.data;
};

const postReview = async(productId, review) => {
    const response = await axios.post(`${URL}/products/${productId}/reviews`, review);
    return response.data;
};

export { getProducts, postReview };