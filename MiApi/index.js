const express = require("express");
const app = express();

app.use(express.json());

const productos = [
  {
    id: 1,
    nombre: "Matcha Latte",
    precio: 4.50,
    categoria: "bebida",
    imagen: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=300"
  },
  {
    id: 2,
    nombre: "Matcha Cake",
    precio: 3.75,
    categoria: "postre",
    imagen: "https://images.unsplash.com/photo-1582716401301-b2407dc7563d?w=300"
  },
  {
    id: 3,
    nombre: "Ceremonial Matcha",
    precio: 5.00,
    categoria: "bebida",
    imagen: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=300"
  },
  {
    id: 4,
    nombre: "Matcha Cookie",
    precio: 2.50,
    categoria: "postre",
    imagen: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=300"
  },
  {
    id: 5,
    nombre: "Iced Matcha",
    precio: 4.00,
    categoria: "bebida",
    imagen: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300"
  }
];

let pedidos = [];

app.get("/productos", (req, res) => {
  res.json(productos);
});

app.post("/pedidos", (req, res) => {
  const nuevoPedido = {
    id: pedidos.length + 1,
    fecha: new Date().toISOString(),
    ...req.body
  };

  pedidos.push(nuevoPedido);

  res.json({
    mensaje: "Pedido realizado correctamente",
    pedido: nuevoPedido
  });
});

app.get("/pedidos", (req, res) => {
  res.json(pedidos);
});

app.listen(3000, "0.0.0.0", () => {
  console.log("API de Matcha Café corriendo en http://localhost:3000");
});