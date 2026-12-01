package com.estoque.realcar.repository;

import com.estoque.realcar.entities.Produto;
import jakarta.persistence.LockModeType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import java.util.Optional;

public interface ProdutoRepository extends JpaRepository<Produto, Long> {
    boolean existsByCodigoIgnoreCase(String codigo);
    boolean existsByCodigoIgnoreCaseAndIdNot(String codigo, Long id);
    long countByQuantidadeLessThanEqual(int quantidade);
    @Query("select p from Produto p where coalesce(p.ativo, true) = true and (:termo is null or lower(p.codigo) like lower(concat('%', :termo, '%')) or lower(p.descricao) like lower(concat('%', :termo, '%'))) and (:baixoEstoque = false or p.quantidade <= p.estoqueMinimo)")
    Page<Produto> pesquisar(@Param("termo") String termo, @Param("baixoEstoque") boolean baixoEstoque, Pageable pageable);
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select p from Produto p where p.id = :id")
    Optional<Produto> buscarParaAtualizacao(@Param("id") Long id);
}
