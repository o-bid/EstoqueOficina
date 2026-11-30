package com.estoque.realcar.controller;

import com.estoque.realcar.dto.request.MovimentacaoEstoqueRequestDTO;
import com.estoque.realcar.dto.response.MovimentacaoEstoqueResponseDTO;
import com.estoque.realcar.service.MovimentacaoEstoqueService;
import jakarta.validation.Valid;
import org.springframework.data.domain.*;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/estoque/movimentacoes")
public class MovimentacaoEstoqueController {
    private final MovimentacaoEstoqueService service;
    public MovimentacaoEstoqueController(MovimentacaoEstoqueService service) { this.service = service; }

    @PostMapping("/produto/{produtoId}")
    public ResponseEntity<MovimentacaoEstoqueResponseDTO> registrar(@PathVariable Long produtoId,
            @Valid @RequestBody MovimentacaoEstoqueRequestDTO dto, Authentication authentication) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.registrar(produtoId, dto, authentication.getName()));
    }
    @GetMapping("/produto/{produtoId}")
    public Page<MovimentacaoEstoqueResponseDTO> porProduto(@PathVariable Long produtoId,
            @RequestParam(defaultValue = "0") int pagina, @RequestParam(defaultValue = "20") int tamanho) {
        return service.listarPorProduto(produtoId, PageRequest.of(Math.max(0, pagina), Math.max(1, Math.min(tamanho, 100)), Sort.by("dataHora").descending()));
    }
    @GetMapping
    public Page<MovimentacaoEstoqueResponseDTO> todas(@RequestParam(defaultValue = "0") int pagina,
            @RequestParam(defaultValue = "20") int tamanho) {
        return service.listarTodas(PageRequest.of(Math.max(0, pagina), Math.max(1, Math.min(tamanho, 100)), Sort.by("dataHora").descending()));
    }
}
