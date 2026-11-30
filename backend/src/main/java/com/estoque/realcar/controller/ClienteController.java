package com.estoque.realcar.controller;

import com.estoque.realcar.entities.Cliente;
import com.estoque.realcar.repository.ClienteRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/clientes")
public class ClienteController {

    private final ClienteRepository repository;

    public ClienteController(ClienteRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Cliente> listar() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Cliente> buscar(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Cliente criar(@RequestBody Cliente cliente) {
        return repository.save(cliente);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Cliente> atualizar(@PathVariable Long id, @RequestBody Cliente cliente) {
        return repository.findById(id).map(c -> {
            c.setRazaoSocial(cliente.getRazaoSocial());
            c.setCnpjCpf(cliente.getCnpjCpf());
            c.setInscricaoEstadual(cliente.getInscricaoEstadual());
            c.setEndereco(cliente.getEndereco());
            c.setBairro(cliente.getBairro());
            c.setCep(cliente.getCep());
            c.setMunicipio(cliente.getMunicipio());
            c.setUf(cliente.getUf());
            c.setFone(cliente.getFone());
            return ResponseEntity.ok(repository.save(c));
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