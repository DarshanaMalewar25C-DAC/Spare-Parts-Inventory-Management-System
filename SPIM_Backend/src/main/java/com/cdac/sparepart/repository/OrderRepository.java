package com.cdac.sparepart.repository;

import com.cdac.sparepart.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.LocalDateTime;
import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {

    List<Order> findByCustomerUsername(String username);

    @Query("select o from Order o where o.orderDate between :from and :to")
    List<Order> findByDateRange(LocalDateTime from, LocalDateTime to);

    @Query("select o from Order o where o.orderStatus in ('BOOKED','CONFIRMED')")
    List<Order> findCurrentOrders();
}
