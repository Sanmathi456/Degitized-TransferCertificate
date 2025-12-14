package com.example.foodapp.repository;

import com.example.foodapp.model.MenuItem;
import com.example.foodapp.model.Restaurant;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MenuItemRepository extends JpaRepository<MenuItem, Long> {
    List<MenuItem> findByRestaurant(Restaurant restaurant);
}





