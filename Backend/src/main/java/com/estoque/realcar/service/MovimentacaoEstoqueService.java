package com.estoque.realcar.service;

import com.estoque.realcar.dto.request.MovimentacaoEstoqueRequestDTO;
import com.estoque.realcar.dto.response.MovimentacaoEstoqueResponseDTO;
import com.estoque.realcar.entities.*;
import com.estoque.realcar.repository.*;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class MovimentacaoEstoqueService {
    private final ProdutoRepository produtoRepository;
    private final MovimentacaoEstoqueRepository movimentacaoRepository;
    public MovimentacaoEstoqueService(ProdutoRepository produtoRepository, MovimentacaoEstoqueRepository movimentacaoRepository) {
        this.produtoRepository = produtoRepository; this.movimentacaoRepository = movimentacaoRepository;
    }
    @Transactional
    public MovimentacaoEstoqueResponseDTO registrar(Long produtoId, MovimentacaoEstoqueRequestDTO dto, String usuario) {
        Produto produto = produtoRepository.buscarParaAtualizacao(produtoId)
                .filter(p -> !Boolean.FALSE.equals(p.getAtivo())).orElseThrow(() -> new EntityNotFoundException("Produto não encontrado."));
        if (dto.getTipo() != TipoMovimentacao.AJUSTE && dto.getQuantidade() < 1) throw new IllegalArgumentException("A quantidade deve ser maior que zero.");
        int anterior = produto.getQuantidade();
        int posterior;
        switch (dto.getTipo()) {
            case ENTRADA -> posterior = Math.addExact(anterior, dto.getQuantidade());
            case SAIDA -> {
                if (dto.getQuantidade() > anterior) throw new IllegalArgumentException("Estoque insuficiente. Saldo atual: " + anterior + ".");
                posterior = anterior - dto.getQuantidade();
            }
            case AJUSTE -> posterior = dto.getQuantidade();
            default -> throw new IllegalArgumentException("Tipo de movimentação inválido.");
        }
        produto.setQuantidade(posterior);
        produtoRepository.save(produto);
        MovimentacaoEstoque m = new MovimentacaoEstoque();
        m.setProduto(produto); m.setTipo(dto.getTipo()); m.setQuantidade(dto.getTipo() == TipoMovimentacao.AJUSTE ? Math.abs(posterior - anterior) : dto.getQuantidade());
        m.setSaldoAnterior(anterior); m.setSaldoPosterior(posterior); m.setMotivo(dto.getMotivo().trim());
        m.setDocumentoReferencia(dto.getDocumentoReferencia()); m.setUsuario(usuario == null ? "desconhecido" : usuario);
        return toDTO(movimentacaoRepository.save(m));
    }
    @Transactional(readOnly = true)
    public Page<MovimentacaoEstoqueResponseDTO> listarPorProduto(Long produtoId, Pageable pageable) {
        if (!produtoRepository.existsById(produtoId)) throw new EntityNotFoundException("Produto não encontrado.");
        return movimentacaoRepository.findByProdutoIdOrderByDataHoraDesc(produtoId, pageable).map(this::toDTO);
    }
    @Transactional(readOnly = true)
    public Page<MovimentacaoEstoqueResponseDTO> listarTodas(Pageable pageable) {
        return movimentacaoRepository.findAll(pageable).map(this::toDTO);
    }
    private MovimentacaoEstoqueResponseDTO toDTO(MovimentacaoEstoque m) {
        Produto p = m.getProduto();
        return new MovimentacaoEstoqueResponseDTO(m.getId(), p.getId(), p.getCodigo(), p.getDescricao(), m.getTipo(),
                m.getQuantidade(), m.getSaldoAnterior(), m.getSaldoPosterior(), m.getMotivo(), m.getDocumentoReferencia(), m.getUsuario(), m.getDataHora());
    }
}
