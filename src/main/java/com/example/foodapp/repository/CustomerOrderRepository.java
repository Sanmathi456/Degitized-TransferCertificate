package com.example.foodapp.repository;

import com.example.foodapp.model.CustomerOrder;
import com.example.foodapp.model.UserAccount;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CustomerOrderRepository extends JpaRepository<CustomerOrder, Long> {
    List<CustomerOrder> findByUser(UserAccount user);
}





