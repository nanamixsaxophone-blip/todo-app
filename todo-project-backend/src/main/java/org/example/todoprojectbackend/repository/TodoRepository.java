package org.example.todoprojectbackend.repository;

import org.example.todoprojectbackend.entity.Todo;
import org.springframework.data.jpa.repository.JpaRepository;
public interface TodoRepository extends JpaRepository<Todo, Long>{

}