package com.estoque.realcar.entities;

/** Perfis de acesso do sistema. Os nomes são usados como authorities ROLE_*. */
public enum UserRole {
    ADMIN,
    GERENTE,
    ESTOQUISTA,
    MECANICO,
    ATENDENTE,
    USER
}
