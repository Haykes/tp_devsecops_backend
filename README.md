# Démarrage d’une API Express avec MySQL

Ce volet du TP DevSecOps relie un serveur Express à un conteneur MySQL. La route d’accueil renvoie un message de démonstration.

## Ce que j’ai appris

J’ai appris à distinguer le démarrage du conteneur de la disponibilité de MySQL et à faire attendre le serveur grâce au contrôle de santé de Docker Compose.

## Suivre le démarrage

Le [fichier Compose](docker-compose.yml) attend le contrôle de santé de MySQL. Le [module de connexion](src/config/db.config.js) lit les variables de l’application. Le [serveur](src/server.js) expose une route de démonstration sur `GET /`. Sa réponse seule ne valide pas la connexion SQL.

## Essai local

Copier `.env.example` dans `.env`, fournir deux mots de passe distincts pour `MYSQL_ROOT_PASSWORD` et `DB_PASSWORD` et utiliser un volume de test neuf. Lancer `docker compose up --build`, puis ouvrir [localhost:8080](http://localhost:8080). Le serveur utilise un compte MySQL dédié.

Le [volet client du TP](https://github.com/Haykes/tp_devsecops_frontend) présente la construction de l’image React et Nginx.

## Déploiement du TP

Le déploiement se déclenche manuellement depuis GitHub Actions sur `main`. Il nécessite un serveur de test et sa clé d’hôte vérifiée dans `SSH_KNOWN_HOSTS`. La configuration `.env` doit déjà être présente sur le serveur. Elle est exclue de l’archive.

Cette version utilise Node.js 24, `mysql2` et un volume de test neuf pour MySQL 8.4. Elle ne modifie pas les données des anciens volumes MySQL 5.7.
