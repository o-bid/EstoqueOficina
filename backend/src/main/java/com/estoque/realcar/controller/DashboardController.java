package com.estoque.realcar.controller;

import com.estoque.realcar.repository.OrdemServicoRepository;
import com.estoque.realcar.repository.ProdutoRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final ProdutoRepository produtoRepository;
    private final OrdemServicoRepository ordemServicoRepository;

    public DashboardController(ProdutoRepository produtoRepository,
                               OrdemServicoRepository ordemServicoRepository) {
        this.produtoRepository = produtoRepository;
        this.ordemServicoRepository = ordemServicoRepository;
    }

    @GetMapping("/stats")
    public Map<String, Object> getStats() {
        long totalProdutos = produtoRepository.count();
        long estoqueBaixo = produtoRepository.countByQuantidadeLessThanEqual(5);
        long ordensAtivas = ordemServicoRepository.countByStatusNot("CONCLUIDO");
        long servicosConcluidos = ordemServicoRepository.countByStatus("CONCLUIDO");

        Map<String, Object> stats = new HashMap<>();
        stats.put("produtos", totalProdutos);
        stats.put("estoqueBaixo", estoqueBaixo);
        stats.put("ordensAtivas", ordensAtivas);
        stats.put("servicosConcluidos", servicosConcluidos);
        return stats;
    }
}