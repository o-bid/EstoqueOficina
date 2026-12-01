package com.estoque.realcar.repository;

import com.estoque.realcar.entities.OrdemServico;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrdemServicoRepository extends JpaRepository<OrdemServico, Long> {
    long countByStatus(String status);
    long countByStatusNot(String status);
}