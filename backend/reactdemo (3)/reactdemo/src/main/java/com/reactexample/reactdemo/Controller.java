package com.reactexample.reactdemo;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin
@RequestMapping("/foods")
public class Controller {

    private final FoodRepo repo;

    public Controller(FoodRepo repo) {
        this.repo = repo;
    }

    // GET ALL
    @GetMapping
    public List<Food> getAllFoods() {
        return repo.findAll();
    }

    // ADD
    @PostMapping
    public Food addFood(@RequestBody Food food) {
        return repo.save(food);
    }

    // UPDATE
    @PutMapping("/{id}")
    public Food updateFood(@PathVariable String id, @RequestBody Food food) {
        food.setId(id);
        return repo.save(food);
    }

    // DELETE
    @DeleteMapping("/{id}")
    public void deleteFood(@PathVariable String id) {
        repo.deleteById(id);
    }
}