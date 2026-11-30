package com.estoque.realcar.dto.response;

import com.estoque.realcar.entities.TipoMovimentacao;
import lombok.*;
import java.time.LocalDateTime;

@Data @AllArgsConstructor
public class MovimentacaoEstoqueResponseDTO {
    private Long id;
    private Long produtoId;
    private String codigoProduto;
    private String descricaoProduto;
    private TipoMovimentacao tipo;
    private Integer quantidade;
    private Integer saldoAnterior;
    private Integer saldoPosterior;
    private String motivo;
    private String documentoReferencia;
    private String usuario;
    private LocalDateTime dataHora;
}
