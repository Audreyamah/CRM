create database if not exists crm_demo;
use crm_demo;

--
-- Structure de la table `clients`
--

CREATE TABLE if not exists `clients` (
  `id` int(11)  auto_increment primary key,
  `firstname` varchar(100) DEFAULT NULL,
  `lastname` varchar(100) DEFAULT NULL,
  `email` varchar(255) unique NOT NULL ,
  `phone` varchar(50) DEFAULT NULL,
  `company` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Déchargement des données de la table `clients`
--

INSERT INTO `clients` (`id`, `firstname`, `lastname`, `email`, `phone`, `company`, `created_at`) VALUES
(1, 'eeee', 'eeee', 'test@test.fr', '0602602993', 'test', '2026-06-14 21:19:37');

-- --------------------------------------------------------

--
-- Structure de la table `users`
--

CREATE TABLE `users` (
  `id` int(11)  auto_increment primary key,
  `email` varchar(255) unique NOT NULL ,
  `password` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Déchargement des données de la table `users`
--

INSERT INTO `users` (`id`, `email`, `password`) VALUES
(1, 'admin@test.fr', '$2b$10$/2GyRkmnwe2k1fPdrtnkRujQkwEs3Xjpqz2ohV/I3eWguhLQ9h8Ny');


