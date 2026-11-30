package com.estoque.realcar.controller;

import com.estoque.realcar.entities.Fornecedor;
import com.estoque.realcar.repository.FornecedorRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/fornecedores")
public class FornecedorController {

    private final FornecedorRepository repository;

    public FornecedorController(FornecedorRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Fornecedor> listar() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Fornecedor> buscar(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Fornecedor criar(@RequestBody Fornecedor fornecedor) {
        return repository.save(fornecedor);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Fornecedor> atualizar(@PathVariable Long id, @RequestBody Fornecedor fornecedor) {
        return repository.findById(id).map(f -> {
            f.setRazaoSocial(fornecedor.getRazaoSocial());
            f.setCnpjCpf(fornecedor.getCnpjCpf());
            f.setContato(fornecedor.getContato());
            f.setFone(fornecedor.getFone());
            f.setEmail(fornecedor.getEmail());
            f.setEndereco(fornecedor.getEndereco());
            f.setCidade(fornecedor.getCidade());
            f.setUf(fornecedor.getUf());
            return ResponseEntity.ok(repository.save(f));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable Long id) {
        if (repository.existsById(id)) {
            repository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}