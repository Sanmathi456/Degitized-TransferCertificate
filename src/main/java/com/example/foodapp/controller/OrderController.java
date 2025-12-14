package com.example.foodapp.controller;

import com.example.foodapp.model.*;
import com.example.foodapp.repository.*;
import jakarta.validation.constraints.Min;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.*;

@Controller
@RequestMapping("/api/orders")
public class OrderController {

    private final CustomerOrderRepository orderRepository;
    private final MenuItemRepository menuItemRepository;
    private final RestaurantRepository restaurantRepository;
    private final UserAccountRepository userRepository;

    public OrderController(CustomerOrderRepository orderRepository, MenuItemRepository menuItemRepository, RestaurantRepository restaurantRepository, UserAccountRepository userRepository) {
        this.orderRepository = orderRepository;
        this.menuItemRepository = menuItemRepository;
        this.restaurantRepository = restaurantRepository;
        this.userRepository = userRepository;
    }

    public record OrderItemRequest(Long menuItemId, @Min(1) int quantity) {}
    public record CreateOrderRequest(String userEmail, Long restaurantId, List<OrderItemRequest> items) {}

    @PostMapping
    @ResponseBody
    public ResponseEntity<CustomerOrder> createOrder(@RequestBody CreateOrderRequest req) {
        UserAccount user = userRepository.findByEmail(req.userEmail()).orElseThrow();
        Restaurant restaurant = restaurantRepository.findById(req.restaurantId()).orElseThrow();

        CustomerOrder order = new CustomerOrder();
        order.setUser(user);
        order.setRestaurant(restaurant);
        order.setStatus("PLACED");

        List<OrderItem> items = new ArrayList<>();
        BigDecimal total = BigDecimal.ZERO;
        for (OrderItemRequest ir : req.items()) {
            MenuItem mi = menuItemRepository.findById(ir.menuItemId()).orElseThrow();
            OrderItem oi = new OrderItem();
            oi.setOrder(order);
            oi.setMenuItem(mi);
            oi.setQuantity(ir.quantity());
            BigDecimal line = mi.getPrice().multiply(BigDecimal.valueOf(ir.quantity()));
            oi.setLineTotal(line);
            items.add(oi);
            total = total.add(line);
        }
        order.setItems(items);
        order.setTotal(total);
        CustomerOrder saved = orderRepository.save(order);
        return ResponseEntity.ok(saved);
    }

    @GetMapping
    @ResponseBody
    public List<CustomerOrder> listOrders(@RequestParam(required = false) String userEmail) {
        if (userEmail == null || userEmail.isBlank()) {
            return orderRepository.findAll();
        }
        return userRepository.findByEmail(userEmail)
                .map(orderRepository::findByUser)
                .orElseGet(List::of);
    }
}





