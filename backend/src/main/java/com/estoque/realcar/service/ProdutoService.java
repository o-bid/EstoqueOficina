package com.estoque.realcar.service;

import com.estoque.realcar.dto.request.ProdutoRequestDTO;
import com.estoque.realcar.dto.response.ProdutoResponseDTO;
import com.estoque.realcar.entities.*;
import com.estoque.realcar.repository.*;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;

@Service
public class ProdutoService {
    private final ProdutoRepository produtoRepository;
    private final MovimentacaoEstoqueRepository movimentacaoRepository;

    public ProdutoService(ProdutoRepository produtoRepository, MovimentacaoEstoqueRepository movimentacaoRepository) {
        this.produtoRepository = produtoRepository;
        this.movimentacaoRepository = movimentacaoRepository;
    }

    @Transactional(readOnly = true)
    public List<ProdutoResponseDTO> listarTodos() {
        return produtoRepository.findAll().stream().filter(p -> !Boolean.FALSE.equals(p.getAtivo())).map(this::toDTO).toList();
    }
    @Transactional(readOnly = true)
    public Page<ProdutoResponseDTO> pesquisar(String termo, boolean baixoEstoque, Pageable pageable) {
        String filtro = termo == null || termo.isBlank() ? null : termo.trim();
        return produtoRepository.pesquisar(filtro, baixoEstoque, pageable).map(this::toDTO);
    }
    @Transactional(readOnly = true)
    public Optional<ProdutoResponseDTO> buscarPorId(Long id) {
        return produtoRepository.findById(id).filter(p -> !Boolean.FALSE.equals(p.getAtivo())).map(this::toDTO);
    }
    @Transactional
    public ProdutoResponseDTO salvar(ProdutoRequestDTO dto) { return salvar(dto, "importacao"); }

    @Transactional
    public ProdutoResponseDTO salvar(ProdutoRequestDTO dto, String usuario) {
        String codigo = dto.getCodigo().trim();
        if (produtoRepository.existsByCodigoIgnoreCase(codigo)) throw new IllegalArgumentException("Já existe um produto com este código.");
        Produto produto = new Produto();
        produto.setCodigo(codigo);
        produto.setDescricao(dto.getDescricao().trim());
        produto.setQuantidade(dto.getQuantidade());
        produto.setValor(dto.getValor());
        produto.setCategoria(dto.getCategoria());
        produto.setUnidade(dto.getUnidade() == null || dto.getUnidade().isBlank() ? "UN" : dto.getUnidade().trim().toUpperCase());
        produto.setEstoqueMinimo(dto.getEstoqueMinimo() == null ? 0 : dto.getEstoqueMinimo());
        produto.setAtivo(true);
        Produto salvo = produtoRepository.save(produto);
        if (salvo.getQuantidade() > 0) {
            MovimentacaoEstoque movimento = new MovimentacaoEstoque();
            movimento.setProduto(salvo); movimento.setTipo(TipoMovimentacao.ENTRADA);
            movimento.setQuantidade(salvo.getQuantidade()); movimento.setSaldoAnterior(0);
            movimento.setSaldoPosterior(salvo.getQuantidade()); movimento.setMotivo("Saldo inicial do cadastro");
            movimento.setUsuario(usuario == null ? "desconhecido" : usuario); movimentacaoRepository.save(movimento);
        }
        return toDTO(salvo);
    }
    @Transactional
    public Optional<ProdutoResponseDTO> atualizar(Long id, ProdutoRequestDTO dto) {
        return produtoRepository.findById(id).filter(p -> !Boolean.FALSE.equals(p.getAtivo())).map(produto -> {
            if (produtoRepository.existsByCodigoIgnoreCaseAndIdNot(dto.getCodigo().trim(), id)) throw new IllegalArgumentException("Já existe outro produto com este código.");
            produto.setCodigo(dto.getCodigo().trim()); produto.setDescricao(dto.getDescricao().trim());
            produto.setValor(dto.getValor()); produto.setCategoria(dto.getCategoria());
            produto.setUnidade(dto.getUnidade() == null || dto.getUnidade().isBlank() ? "UN" : dto.getUnidade().trim().toUpperCase());
            produto.setEstoqueMinimo(dto.getEstoqueMinimo() == null ? 0 : dto.getEstoqueMinimo());
            // A quantidade é deliberadamente alterada apenas pelo serviço de movimentação.
            return toDTO(produtoRepository.save(produto));
        });
    }
    @Transactional
    public boolean deletar(Long id) {
        return produtoRepository.findById(id).filter(p -> !Boolean.FALSE.equals(p.getAtivo())).map(p -> { p.setAtivo(false); return true; }).orElse(false);
    }
    public ProdutoResponseDTO toDTO(Produto p) {
        int saldo = p.getQuantidade() == null ? 0 : p.getQuantidade();
        int minimo = p.getEstoqueMinimo() == null ? 0 : p.getEstoqueMinimo();
        return ProdutoResponseDTO.builder().id(p.getId()).codigo(p.getCodigo()).descricao(p.getDescricao())
                .quantidade(saldo).valor(p.getValor()).categoria(p.getCategoria()).unidade(p.getUnidade() == null ? "UN" : p.getUnidade())
                .estoqueMinimo(minimo).ativo(!Boolean.FALSE.equals(p.getAtivo()))
                .estoqueBaixo(saldo <= minimo).atualizadoEm(p.getAtualizadoEm()).build();
    }
}
