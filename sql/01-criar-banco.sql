-- ============================================================
-- SQL na Prática · 01 · Criar o banco da loja
-- Compatível com MySQL 8 (e quase todo o resto roda em SQLite).
-- Capítulo relacionado no Learning SQL: Cap. 2
-- (Creating and Populating a Database)
-- ============================================================

CREATE DATABASE IF NOT EXISTS loja;
USE loja;

DROP TABLE IF EXISTS pedidos;
DROP TABLE IF EXISTS produtos;
DROP TABLE IF EXISTS clientes;

CREATE TABLE clientes (
  id     INT PRIMARY KEY AUTO_INCREMENT,
  nome   VARCHAR(100) NOT NULL,
  cidade VARCHAR(60)  NOT NULL,
  idade  INT          NOT NULL,
  CHECK (idade BETWEEN 0 AND 120)
);

CREATE TABLE produtos (
  id        INT PRIMARY KEY AUTO_INCREMENT,
  nome      VARCHAR(100)   NOT NULL,
  categoria VARCHAR(60)    NOT NULL,
  preco     DECIMAL(10, 2) NOT NULL,
  estoque   INT            NOT NULL DEFAULT 0,
  CHECK (preco >= 0),
  CHECK (estoque >= 0)
);

CREATE TABLE pedidos (
  id          INT PRIMARY KEY AUTO_INCREMENT,
  cliente_id  INT         NOT NULL,
  produto_id  INT         NOT NULL,
  quantidade  INT         NOT NULL,
  data_pedido DATE        NOT NULL,
  status      VARCHAR(20) NOT NULL,
  FOREIGN KEY (cliente_id) REFERENCES clientes (id),
  FOREIGN KEY (produto_id) REFERENCES produtos (id),
  CHECK (quantidade > 0)
);

INSERT INTO clientes (id, nome, cidade, idade) VALUES
  (1, 'Ana Souza', 'São Paulo', 29),
  (2, 'Bruno Lima', 'Rio de Janeiro', 34),
  (3, 'Carla Mendes', 'São Paulo', 41),
  (4, 'Diego Santos', 'Belo Horizonte', 23),
  (5, 'Elisa Rocha', 'Curitiba', 31),
  (6, 'Felipe Alves', 'São Paulo', 27),
  (7, 'Gabriela Dias', 'Salvador', 36),
  (8, 'Helder Costa', 'São Paulo', 30),
  (9, 'Igor Ferreira', 'Fortaleza', 25),
  (10, 'Julia Martins', 'Curitiba', 28),
  (11, 'Kaique Oliveira', 'Rio de Janeiro', 22),
  (12, 'Larissa Gomes', 'Belo Horizonte', 38),
  (13, 'Marina Duarte', 'Santos', 33);

INSERT INTO produtos (id, nome, categoria, preco, estoque) VALUES
  (1, 'Fone Bluetooth Air31', 'Áudio', 89.90, 140),
  (2, 'Teclado Mecânico RGB', 'Periféricos', 249.90, 35),
  (3, 'Mouse Sem Fio', 'Periféricos', 119.90, 80),
  (4, 'Monitor 24 Polegadas', 'Vídeo', 899.90, 12),
  (5, 'Caixa de Som Portátil', 'Áudio', 179.90, 60),
  (6, 'Webcam Full HD', 'Vídeo', 229.90, 45),
  (7, 'Cadeira Gamer', 'Móveis', 1299.90, 8),
  (8, 'Luminária LED', 'Casa', 69.90, 200),
  (9, 'Smartwatch Fit', 'Wearables', 349.90, 50),
  (10, 'Carregador Turbo 65W', 'Acessórios', 99.90, 300),
  (11, 'Suporte para Notebook', 'Acessórios', 79.90, 25);

INSERT INTO pedidos (id, cliente_id, produto_id, quantidade, data_pedido, status) VALUES
  (1, 1, 1, 2, '2026-11-02', 'entregue'),
  (2, 2, 4, 1, '2026-11-05', 'entregue'),
  (3, 3, 2, 1, '2026-11-08', 'entregue'),
  (4, 8, 9, 1, '2026-11-10', 'entregue'),
  (5, 5, 3, 3, '2026-11-12', 'enviado'),
  (6, 6, 1, 1, '2026-11-15', 'entregue'),
  (7, 7, 5, 2, '2026-11-18', 'entregue'),
  (8, 4, 10, 4, '2026-11-20', 'cancelado'),
  (9, 9, 6, 1, '2026-11-22', 'enviado'),
  (10, 10, 8, 5, '2026-11-25', 'entregue'),
  (11, 1, 9, 1, '2026-11-27', 'entregue'),
  (12, 11, 1, 3, '2026-12-01', 'entregue'),
  (13, 12, 7, 1, '2026-12-03', 'enviado'),
  (14, 8, 2, 2, '2026-12-05', 'entregue'),
  (15, 3, 5, 1, '2026-12-08', 'entregue'),
  (16, 6, 10, 2, '2026-12-10', 'pendente');
