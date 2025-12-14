package com.example.foodapp.controller;

import com.example.foodapp.model.MenuItem;
import com.example.foodapp.model.Restaurant;
import com.example.foodapp.repository.MenuItemRepository;
import com.example.foodapp.repository.RestaurantRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Controller
@RequestMapping("/")
public class RestaurantController {

    private final RestaurantRepository restaurantRepository;
    private final MenuItemRepository menuItemRepository;

    public RestaurantController(RestaurantRepository restaurantRepository, MenuItemRepository menuItemRepository) {
        this.restaurantRepository = restaurantRepository;
        this.menuItemRepository = menuItemRepository;
    }

    @GetMapping
    public String home(Model model) {
        model.addAttribute("restaurants", restaurantRepository.findAll());
        return "index";
    }

    @GetMapping("api/restaurants")
    @ResponseBody
    public List<Restaurant> listRestaurantsApi() {
        return restaurantRepository.findAll();
    }

    @GetMapping("restaurant/{id}")
    public String viewRestaurant(@PathVariable Long id, Model model) {
        Restaurant restaurant = restaurantRepository.findById(id).orElseThrow();
        List<MenuItem> menu = menuItemRepository.findByRestaurant(restaurant);
        model.addAttribute("restaurant", restaurant);
        model.addAttribute("menu", menu);
        return "restaurant";
    }

    @PostMapping("api/restaurants")
    @ResponseBody
    public Restaurant createRestaurant(@RequestBody Restaurant restaurant) {
        return restaurantRepository.save(restaurant);
    }

    @PostMapping("api/restaurants/{id}/menu")
    @ResponseBody
    public ResponseEntity<MenuItem> addMenuItem(@PathVariable Long id, @RequestBody MenuItem menuItem) {
        Restaurant restaurant = restaurantRepository.findById(id).orElseThrow();
        menuItem.setRestaurant(restaurant);
        return ResponseEntity.ok(menuItemRepository.save(menuItem));
    }
}





