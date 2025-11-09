const express = require('express');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

let menuItems = [
  {
    id: uuidv4(),
    name: "Samosa",
    description: "Crispy pastry with savory potato filling",
    price: 15.00,
    category: "Snacks",
    imageUrl: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400",
    isAvailable: true
  },
  {
    id: uuidv4(),
    name: "Masala Chai",
    description: "Traditional spiced tea",
    price: 8.00,
    category: "Drinks",
    imageUrl: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400",
    isAvailable: true
  },
  {
    id: uuidv4(),
    name: "Chicken Biryani",
    description: "Fragrant rice with tender chicken and aromatic spices",
    price: 45.00,
    category: "Lunch",
    imageUrl: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400",
    isAvailable: true
  }
];

app.get('/api/menu', (req, res) => {
  const { category } = req.query;
  
  if (category) {
    const filteredItems = menuItems.filter(item => 
      item.category.toLowerCase() === category.toLowerCase()
    );
    return res.status(200).json(filteredItems);
  }
  
  res.status(200).json(menuItems);
});

app.get('/api/menu/:id', (req, res) => {
  const { id } = req.params;
  const menuItem = menuItems.find(item => item.id === id);
  
  if (!menuItem) {
    return res.status(404).json({ error: 'Menu item not found' });
  }
  
  res.status(200).json(menuItem);
});

app.post('/api/menu', (req, res) => {
  const { name, description, price, category, imageUrl, isAvailable } = req.body;
  
  if (!name || !description || price === undefined || !category) {
    return res.status(400).json({ 
      error: 'Missing required fields: name, description, price, and category are required' 
    });
  }
  
  const newMenuItem = {
    id: uuidv4(),
    name,
    description,
    price: Number(price),
    category,
    imageUrl: imageUrl || '',
    isAvailable: isAvailable !== undefined ? isAvailable : true
  };
  
  menuItems.push(newMenuItem);
  res.status(201).json(newMenuItem);
});

app.put('/api/menu/:id', (req, res) => {
  const { id } = req.params;
  const { name, description, price, category, imageUrl, isAvailable } = req.body;
  
  const index = menuItems.findIndex(item => item.id === id);
  
  if (index === -1) {
    return res.status(404).json({ error: 'Menu item not found' });
  }
  
  if (!name || !description || price === undefined || !category) {
    return res.status(400).json({ 
      error: 'Missing required fields: name, description, price, and category are required' 
    });
  }
  
  const updatedMenuItem = {
    id,
    name,
    description,
    price: Number(price),
    category,
    imageUrl: imageUrl || '',
    isAvailable: isAvailable !== undefined ? isAvailable : true
  };
  
  menuItems[index] = updatedMenuItem;
  res.status(200).json(updatedMenuItem);
});

app.delete('/api/menu/:id', (req, res) => {
  const { id } = req.params;
  const index = menuItems.findIndex(item => item.id === id);
  
  if (index === -1) {
    return res.status(404).json({ error: 'Menu item not found' });
  }
  
  menuItems.splice(index, 1);
  res.status(204).send();
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Menu API server running on port ${PORT}`);
});
