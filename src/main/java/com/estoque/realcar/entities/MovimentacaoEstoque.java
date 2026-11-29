package com.estoque.realcar.entities;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "movimentacoes_estoque", indexes = {
        @Index(name = "idx_mov_produto_data", columnList = "produto_id,data_hora")
})
@Getter @Setter @NoArgsConstructor
public class MovimentacaoEstoque {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "produto_id", nullable = false)
    private Produto produto;
    @Enumerated(EnumType.STRING) @Column(nullable = false, length = 12)
    private TipoMovimentacao tipo;
    @Column(nullable = false)
    private Integer quantidade;
    @Column(nullable = false)
    private Integer saldoAnterior;
    @Column(nullable = false)
    private Integer saldoPosterior;
    @Column(nullable = false, length = 240)
    private String motivo;
    @Column(length = 80)
    private String documentoReferencia;
    @Column(nullable = false, length = 120)
    private String usuario;
    @Column(nullable = false, updatable = false)
    private LocalDateTime dataHora;
    @PrePersist void registrarData() { dataHora = LocalDateTime.now(); }
}
