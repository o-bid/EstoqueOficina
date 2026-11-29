package com.estoque.realcar.controller;

import com.estoque.realcar.dto.request.ProdutoRequestDTO;
import com.estoque.realcar.dto.response.ProdutoResponseDTO;
import com.estoque.realcar.service.ExcelImportService;
import com.estoque.realcar.service.ProdutoService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.security.core.Authentication;

@RestController
@RequestMapping("/produtos")

public class ProdutoController {

    private final ProdutoService produtoService;
    private final ExcelImportService excelImportService;

    public ProdutoController(ProdutoService produtoService, ExcelImportService excelImportService) {
        this.produtoService = produtoService;
        this.excelImportService = excelImportService;
    }

    @GetMapping("/pesquisa")
    public ResponseEntity<Page<ProdutoResponseDTO>> pesquisar(
            @RequestParam(required = false) String termo,
            @RequestParam(defaultValue = "false") boolean baixoEstoque,
            @RequestParam(defaultValue = "0") int pagina,
            @RequestParam(defaultValue = "10") int tamanho,
            @RequestParam(defaultValue = "descricao") String ordenarPor,
            @RequestParam(defaultValue = "asc") String direcao) {
        int pageSize = Math.max(1, Math.min(tamanho, 100));
        String campoOrdenacao = java.util.Set.of("codigo", "descricao", "quantidade", "valor", "atualizadoEm").contains(ordenarPor) ? ordenarPor : "descricao";
        Sort sort = "desc".equalsIgnoreCase(direcao) ? Sort.by(campoOrdenacao).descending() : Sort.by(campoOrdenacao).ascending();
        return ResponseEntity.ok(produtoService.pesquisar(termo, baixoEstoque, PageRequest.of(Math.max(0, pagina), pageSize, sort)));
    }

    @GetMapping
    public ResponseEntity<List<ProdutoResponseDTO>> listarTodos() {
        return ResponseEntity.ok(produtoService.listarTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProdutoResponseDTO> buscarPorId(@PathVariable Long id) {
        return produtoService.buscarPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<ProdutoResponseDTO> criar(@Valid @RequestBody ProdutoRequestDTO dto, Authentication authentication) {
        ProdutoResponseDTO salvo = produtoService.salvar(dto, authentication.getName());
        return ResponseEntity.status(HttpStatus.CREATED).body(salvo);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ProdutoResponseDTO> atualizar(@PathVariable Long id, @Valid @RequestBody ProdutoRequestDTO dto) {
        return produtoService.atualizar(id, dto)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable Long id) {
        boolean deletado = produtoService.deletar(id);
        return deletado ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }

    @PostMapping(value = "/importar", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> importarDePlanilha(@RequestParam("file") MultipartFile file) {
        if (file == null || file.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("erro", "Por favor, selecione um arquivo válido para importação."));
        }

        try {
            int totalImportado = excelImportService.importarESalvar(file);
            return ResponseEntity.ok(Map.of(
                    "sucesso", true,
                    "totalImportado", totalImportado
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("erro", "Erro ao processar o arquivo: " + e.getMessage()));
        }
    }

    @PostMapping(value = "/importar/visualizar", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> visualizarImportacao(@RequestParam("file") MultipartFile file) {
        if (file == null || file.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("erro", "Por favor, selecione um arquivo válido para pré-visualização."));
        }

        try {
            List<ProdutoRequestDTO> produtos = excelImportService.importarDePlanilha(file);
            return ResponseEntity.ok(Map.of(
                    "total", produtos.size(),
                    "produtos", produtos
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("erro", "Erro ao realizar pré-visualização da planilha: " + e.getMessage()));
        }
    }
}