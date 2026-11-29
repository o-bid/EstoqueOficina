package com.estoque.realcar.repository;

import com.estoque.realcar.entities.MovimentacaoEstoque;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MovimentacaoEstoqueRepository extends JpaRepository<MovimentacaoEstoque, Long> {
    Page<MovimentacaoEstoque> findByProdutoIdOrderByDataHoraDesc(Long produtoId, Pageable pageable);
}
