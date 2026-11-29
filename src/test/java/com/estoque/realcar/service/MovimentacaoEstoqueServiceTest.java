package com.estoque.realcar.service;

import com.estoque.realcar.dto.request.MovimentacaoEstoqueRequestDTO;
import com.estoque.realcar.entities.*;
import com.estoque.realcar.repository.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import java.math.BigDecimal;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class MovimentacaoEstoqueServiceTest {
    @Mock ProdutoRepository produtoRepository;
    @Mock MovimentacaoEstoqueRepository movimentacaoRepository;
    @InjectMocks MovimentacaoEstoqueService service;
    Produto produto;

    @BeforeEach void setUp() {
        produto = new Produto(); produto.setId(7L); produto.setCodigo("FILTRO-01");
        produto.setDescricao("Filtro de óleo"); produto.setQuantidade(8); produto.setValor(new BigDecimal("25.90")); produto.setAtivo(true);
        when(produtoRepository.buscarParaAtualizacao(7L)).thenReturn(Optional.of(produto));
        lenient().when(movimentacaoRepository.save(any(MovimentacaoEstoque.class))).thenAnswer(inv -> inv.getArgument(0));
    }
    @Test void entradaDeveSomarAoSaldoERegistrarMovimento() {
        var result = service.registrar(7L, request(TipoMovimentacao.ENTRADA, 5), "estoquista");
        assertEquals(13, produto.getQuantidade()); assertEquals(8, result.getSaldoAnterior());
        assertEquals(13, result.getSaldoPosterior()); assertEquals("estoquista", result.getUsuario());
        verify(produtoRepository).save(produto);
    }
    @Test void saidaDeveSubtrairDoSaldo() {
        var result = service.registrar(7L, request(TipoMovimentacao.SAIDA, 3), "mecanico");
        assertEquals(5, produto.getQuantidade()); assertEquals(5, result.getSaldoPosterior());
    }
    @Test void saidaMaiorQueSaldoDeveSerRejeitadaSemAlterarEstoque() {
        assertThrows(IllegalArgumentException.class, () -> service.registrar(7L, request(TipoMovimentacao.SAIDA, 9), "mecanico"));
        assertEquals(8, produto.getQuantidade()); verify(produtoRepository, never()).save(any()); verify(movimentacaoRepository, never()).save(any());
    }
    @Test void ajusteDefineNovoSaldo() {
        var result = service.registrar(7L, request(TipoMovimentacao.AJUSTE, 11), "gerente");
        assertEquals(11, produto.getQuantidade()); assertEquals(8, result.getSaldoAnterior());
        assertEquals(3, result.getQuantidade());
    }
    @Test void ajustePermiteZerarSaldo() {
        var result = service.registrar(7L, request(TipoMovimentacao.AJUSTE, 0), "gerente");
        assertEquals(0, produto.getQuantidade()); assertEquals(8, result.getQuantidade());
    }
    private MovimentacaoEstoqueRequestDTO request(TipoMovimentacao tipo, int quantidade) {
        var dto = new MovimentacaoEstoqueRequestDTO(); dto.setTipo(tipo); dto.setQuantidade(quantidade); dto.setMotivo("Teste automatizado"); return dto;
    }
}
