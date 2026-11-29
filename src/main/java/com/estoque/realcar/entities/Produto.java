package com.estoque.realcar.entities;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "produtos", uniqueConstraints = @UniqueConstraint(name = "uk_produto_codigo", columnNames = "codigo"), indexes = {
        @Index(name = "idx_produto_codigo", columnList = "codigo"),
        @Index(name = "idx_produto_descricao", columnList = "descricao")
})
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Produto {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 60)
    private String codigo;
    @Column(nullable = false, length = 180)
    private String descricao;
    @Column(nullable = false)
    private Integer quantidade;
    @Column(nullable = false, precision = 12, scale = 2)
    private BigDecimal valor;
    @Column(length = 100)
    private String categoria;
    @Column(nullable = false, length = 12, columnDefinition = "varchar(12) default 'UN'")
    private String unidade = "UN";
    @Column(nullable = false, columnDefinition = "integer default 0")
    private Integer estoqueMinimo = 0;
    @Column(nullable = false, columnDefinition = "boolean default true")
    private Boolean ativo = true;
    @Version
    private Long versao;
    @Column(updatable = false)
    private LocalDateTime criadoEm;
    @Column
    private LocalDateTime atualizadoEm;

    @PrePersist
    void antesDeInserir() {
        LocalDateTime agora = LocalDateTime.now();
        criadoEm = agora;
        atualizadoEm = agora;
        if (unidade == null || unidade.isBlank()) unidade = "UN";
        if (estoqueMinimo == null) estoqueMinimo = 0;
        if (ativo == null) ativo = true;
    }
    @PreUpdate
    void antesDeAtualizar() { atualizadoEm = LocalDateTime.now(); }
}
