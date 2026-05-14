CREATE DATABASE IF NOT EXISTS bss_portfolio
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE bss_portfolio;

CREATE TABLE IF NOT EXISTS messages (
    id         INT          AUTO_INCREMENT PRIMARY KEY,
    name       VARCHAR(100) NOT NULL,
    email      VARCHAR(150) NOT NULL,
    message    TEXT         NOT NULL,
    sent_at    DATETIME     DEFAULT CURRENT_TIMESTAMP
);