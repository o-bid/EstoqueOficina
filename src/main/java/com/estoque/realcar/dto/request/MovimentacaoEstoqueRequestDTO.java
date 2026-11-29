package com.estoque.realcar.dto.request;

import com.estoque.realcar.entities.TipoMovimentacao;
import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class MovimentacaoEstoqueRequestDTO {
    @NotNull private TipoMovimentacao tipo;
    @NotNull @Min(0) private Integer quantidade;
    @NotBlank @Size(max = 240) private String motivo;
    @Size(max = 80) private String documentoReferencia;
}
