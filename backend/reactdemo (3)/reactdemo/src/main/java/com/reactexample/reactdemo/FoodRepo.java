package com.reactexample.reactdemo;

import org.springframework.data.mongodb.repository.MongoRepository;

public interface FoodRepo extends MongoRepository<Food, String> {
}