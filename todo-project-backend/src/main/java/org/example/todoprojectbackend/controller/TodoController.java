package org.example.todoprojectbackend.controller;

import org.springframework.web.bind.annotation.*;
import java.util.List;
import org.example.todoprojectbackend.entity.Todo;
import org.example.todoprojectbackend.repository.TodoRepository;

@RestController
@RequestMapping("/api/todos")
@CrossOrigin(origins = "http://localhost:5173",
methods = { RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE,RequestMethod.OPTIONS})
public class TodoController {
    private final TodoRepository repository;

    public TodoController(TodoRepository repository) {

        this.repository = repository;
    }

    //一覧取得
    @GetMapping
    public List<Todo> getAll(){

        return repository.findAll();
    }

    //新規追加
    @PostMapping
    public Todo create(@RequestBody Todo todo) {

        return repository.save(todo);
    }

    //削除
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        repository.deleteById(id);
    }

    //更新
    @PutMapping("/{id}")
    public Todo toggleComplete(@PathVariable Long id){
        Todo todo = repository.findById(id).orElseThrow();
        todo.setCompleted(!todo.isCompleted());
        return repository.save(todo);
    }
}