import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import './ProductList.css';

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const plantsData = [
    {
      category: 'Aromatic Plants',
      plants: [
        {
          name: 'Lavender',
          image:
            'https://cdn.pixabay.com/photo/2020/06/10/17/03/lavender-5283278_1280.jpg',
          description:
            'A fragrant plant known for its calming scent and purple flowers.',
          cost: '$15',
        },
        {
          name: 'Rosemary',
          image:
            'https://cdn.pixabay.com/photo/2019/10/11/12/57/rosemary-4541248_1280.jpg',
          description:
            'An aromatic herb used in cooking and known for its piney fragrance.',
          cost: '$12',
        },
        {
          name: 'Mint',
          image:
            'https://cdn.pixabay.com/photo/2016/01/07/18/16/mint-1126282_1280.jpg',
          description:
            'A refreshing herb with a cool flavor, great for teas and recipes.',
          cost: '$10',
        },
        {
          name: 'Jasmine',
          image:
            'https://cdn.pixabay.com/photo/2014/12/04/14/37/jasmine-557242_1280.jpg',
          description:
            'A sweetly scented flowering plant perfect for indoor fragrance.',
          cost: '$18',
        },
        {
          name: 'Chamomile',
          image:
            'https://cdn.pixabay.com/photo/2016/08/19/08/44/chamomile-1604158_1280.jpg',
          description:
            'A gentle herb known for its soothing aroma and daisy-like flowers.',
          cost: '$14',
        },
        {
          name: 'Lemon Balm',
          image:
            'https://cdn.pixabay.com/photo/2019/09/16/07/51/lemon-balm-4480250_1280.jpg',
          description:
            'A lemon-scented herb from the mint family, great for relaxation.',
          cost: '$11',
        },
      ],
    },
    {
      category: 'Medicinal Plants',
      plants: [
        {
          name: 'Aloe Vera',
          image:
            'https://cdn.pixabay.com/photo/2018/04/02/07/42/leaf-3283498_1280.jpg',
          description:
            'A succulent plant known for its healing properties and gel-filled leaves.',
          cost: '$14',
        },
        {
          name: 'Echinacea',
          image:
            'https://cdn.pixabay.com/photo/2014/07/05/08/18/echinacea-383961_1280.jpg',
          description:
            'A flowering plant used to boost immunity and fight colds.',
          cost: '$16',
        },
        {
          name: 'Tulsi (Holy Basil)',
          image:
            'https://cdn.pixabay.com/photo/2022/05/19/15/08/indian-basil-7207891_1280.jpg',
          description:
            'A sacred plant in Indian culture with powerful medicinal benefits.',
          cost: '$13',
        },
        {
          name: 'Calendula',
          image:
            'https://cdn.pixabay.com/photo/2019/07/15/18/28/flowers-4340127_1280.jpg',
          description:
            'A vibrant marigold-like flower used for healing skin conditions.',
          cost: '$12',
        },
        {
          name: 'Peppermint',
          image:
            'https://cdn.pixabay.com/photo/2017/07/12/12/23/peppermint-2496773_1280.jpg',
          description:
            'A hybrid mint used for digestive relief and headache treatment.',
          cost: '$11',
        },
        {
          name: 'Sage',
          image:
            'https://cdn.pixabay.com/photo/2016/01/27/05/20/sage-1163988_1280.jpg',
          description:
            'A herb used in traditional medicine for memory and inflammation.',
          cost: '$13',
        },
      ],
    },
    {
      category: 'Decorative Plants',
      plants: [
        {
          name: 'Snake Plant',
          image:
            'https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg',
          description:
            'A hardy plant with upright, sword-shaped leaves that purifies air.',
          cost: '$15',
        },
        {
          name: 'Fiddle Leaf Fig',
          image:
            'https://cdn.pixabay.com/photo/2014/10/10/04/27/plant-482817_1280.jpg',
          description:
            'A popular indoor tree known for its large, violin-shaped leaves.',
          cost: '$25',
        },
        {
          name: 'Spider Plant',
          image:
            'https://cdn.pixabay.com/photo/2018/11/15/10/32/plants-3816945_1280.jpg',
          description:
            'An easy-to-grow plant with arching leaves and air-purifying qualities.',
          cost: '$12',
        },
        {
          name: 'Peace Lily',
          image:
            'https://cdn.pixabay.com/photo/2019/06/17/18/05/peace-lily-4280693_1280.jpg',
          description:
            'An elegant plant with white blooms that thrives in low light.',
          cost: '$18',
        },
        {
          name: 'Boston Fern',
          image:
            'https://cdn.pixabay.com/photo/2020/04/19/00/09/fern-5061512_1280.jpg',
          description:
            'A lush fern with feathery fronds, perfect for hanging baskets.',
          cost: '$16',
        },
        {
          name: 'Rubber Plant',
          image:
            'https://cdn.pixabay.com/photo/2020/02/01/02/08/ficus-4809498_1280.jpg',
          description:
            'A bold plant with glossy, dark green leaves that adds drama to any room.',
          cost: '$20',
        },
      ],
    },
  ];

  const isInCart = (plantName) => {
    return cartItems.some((item) => item.name === plantName);
  };

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div className="product-list-container">
      <h1 className="product-list-title">Our Plants</h1>
      {plantsData.map((section) => (
        <div key={section.category} className="plant-section">
          <h2 className="section-title">{section.category}</h2>
          <div className="plants-grid">
            {section.plants.map((plant) => (
              <div key={plant.name} className="plant-card">
                <img
                  src={plant.image}
                  alt={plant.name}
                  className="plant-image"
                />
                <div className="plant-info">
                  <h3 className="plant-name">{plant.name}</h3>
                  <p className="plant-description">{plant.description}</p>
                  <p className="plant-cost">{plant.cost}</p>
                  <button
                    className={`add-to-cart-btn ${
                      isInCart(plant.name) ? 'added' : ''
                    }`}
                    onClick={() => handleAddToCart(plant)}
                    disabled={isInCart(plant.name)}
                  >
                    {isInCart(plant.name) ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
