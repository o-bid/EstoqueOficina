package com.estoque.realcar.dto.response;

import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class ProdutoResponseDTO {
    private Long id;
    private String codigo;
    private String descricao;
    private Integer quantidade;
    private BigDecimal valor;
    private String categoria;
    private String unidade;
    private Integer estoqueMinimo;
    private Boolean ativo;
    private Boolean estoqueBaixo;
    private LocalDateTime atualizadoEm;
}
