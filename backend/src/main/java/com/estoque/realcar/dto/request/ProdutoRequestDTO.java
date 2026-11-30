package com.estoque.realcar.dto.request;

import jakarta.validation.constraints.*;
import lombok.*;
import java.math.BigDecimal;

@Data @NoArgsConstructor @AllArgsConstructor
public class ProdutoRequestDTO {
    @NotBlank(message = "O código do produto é obrigatório") @Size(max = 60)
    private String codigo;
    @NotBlank(message = "A descrição do produto é obrigatória") @Size(max = 180)
    private String descricao;
    @NotNull(message = "A quantidade é obrigatória") @Min(0)
    private Integer quantidade;
    @NotNull(message = "O valor é obrigatório") @DecimalMin("0.00") @Digits(integer = 10, fraction = 2)
    private BigDecimal valor;
    @Size(max = 100) private String categoria;
    @Size(max = 12) private String unidade = "UN";
    @NotNull @Min(0) private Integer estoqueMinimo = 0;
}
